import uuid

from rest_framework import generics, serializers
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import AdReward
from .serializers import AdRewardSerializer
from django.conf import settings
from django.db import transaction
from django.utils import timezone
from urllib.parse import parse_qs

from rest_framework.permissions import AllowAny

from .verification import verify_admob_signature
from .services import grant_ad_reward


class AdRewardRequestView(APIView):

    permission_classes = [IsAuthenticated]

    REWARD_CONFIG = {
        'COINS': 25,
        'DOUBLE_SCORE': 0,
        'EXTRA_LIFE': 1,
        'EXTRA_MOVES': 5,
    }

    def post(self, request):

        reward_type = request.data.get('reward_type')

        if reward_type not in self.REWARD_CONFIG:
            return Response(
                {'error': 'Invalid reward type.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        ad_reward = AdReward.objects.create(
            user=request.user,
            reward_type=reward_type,
            reward_amount=self.REWARD_CONFIG[reward_type],
            ad_event_id=str(uuid.uuid4()),
            status='REQUESTED'
        )

        serializer = AdRewardSerializer(ad_reward)

        return Response(
            {
                'message': 'Advertisement reward request created.',
                'ad_reward': serializer.data
            },
            status=status.HTTP_201_CREATED
        )


class AdRewardHistoryView(generics.ListAPIView):

    serializer_class = AdRewardSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return AdReward.objects.filter(
            user=self.request.user
        ).order_by('-created_at')
class AdRewardVerificationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        ad_event_id = request.data.get('ad_event_id')

        if not ad_event_id:
            return Response(
                {'error': 'Advertisement event ID is required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        ad_reward = AdReward.objects.filter(
            ad_event_id=ad_event_id,
            user=request.user
        ).first()

        if not ad_reward:
            return Response(
                {'error': 'Advertisement reward request not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if ad_reward.status == 'GRANTED':
            return Response(
                {'message': 'Reward already granted.'},
                status=status.HTTP_200_OK
            )

        return Response(
            {
                'message': 'Reward is awaiting trusted provider verification.',
                'status': ad_reward.status
            },
            status=status.HTTP_200_OK
        )
class AdMobSSVCallbackView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):

        # Preserve the original query string for signature verification.
        query_string = request.META.get('QUERY_STRING', '')

        if not verify_admob_signature(query_string):
            return Response(
                {'error': 'Invalid AdMob signature.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        params = parse_qs(query_string)

        try:
            transaction_id = params['transaction_id'][0]
            custom_data = params['custom_data'][0]
            reward_amount = int(params['reward_amount'][0])
            reward_item = params['reward_item'][0]

        except (KeyError, IndexError, ValueError):
            return Response(
                {'error': 'Invalid callback parameters.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        with transaction.atomic():

            ad_reward = AdReward.objects.select_for_update().filter(
                ad_event_id=custom_data,
                provider='ADMOB'
            ).first()

            if not ad_reward:
                return Response(
                    {'error': 'Advertisement reward request not found.'},
                    status=status.HTTP_404_NOT_FOUND
                )

            if ad_reward.status == 'GRANTED':
                return Response(
                    {'message': 'Reward already granted.'},
                    status=status.HTTP_200_OK
                )

            if ad_reward.provider_transaction_id:
                return Response(
                    {'error': 'Transaction already processed.'},
                    status=status.HTTP_409_CONFLICT
                )

            if reward_amount != ad_reward.reward_amount:
                return Response(
                    {'error': 'Reward amount mismatch.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if reward_item.lower() != 'coins':
                return Response(
                    {'error': 'Invalid reward item.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            ad_reward.provider_transaction_id = transaction_id
            ad_reward.provider_reward_amount = reward_amount
            ad_reward.provider_reward_item = reward_item
            ad_reward.status = 'VERIFIED'
            ad_reward.verified_at = timezone.now()

            ad_reward.save()

            grant_ad_reward(ad_reward)

        return Response(
            {'message': 'Advertisement reward verified and granted.'},
            status=status.HTTP_200_OK
        )