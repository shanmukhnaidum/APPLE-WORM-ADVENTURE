import requests

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.asymmetric.utils import encode_dss_signature
from cryptography.hazmat.primitives import serialization
from cryptography.exceptions import InvalidSignature
from urllib.parse import unquote


ADMOB_PUBLIC_KEYS_URL = (
    "https://www.gstatic.com/admob/reward/verifier-keys.json"
)


def verify_admob_signature(query_string):

    try:
        # Preserve the original callback parameter order.
        parts = query_string.split('&')

        signature_index = next(
            i for i, part in enumerate(parts)
            if part.startswith('signature=')
        )

        key_id_index = next(
            i for i, part in enumerate(parts)
            if part.startswith('key_id=')
        )

        if key_id_index != signature_index + 1:
            return False

        signed_content = '&'.join(parts[:signature_index]).encode('utf-8')

        signature = unquote(
            parts[signature_index].split('=', 1)[1]
        )

        key_id = int(
            parts[key_id_index].split('=', 1)[1]
        )

        # Download Google's public keys.
        response = requests.get(
            ADMOB_PUBLIC_KEYS_URL,
            timeout=10
        )
        response.raise_for_status()

        keys = response.json().get('keys', [])

        public_key_data = next(
            (key for key in keys if key.get('keyId') == key_id),
            None
        )

        if not public_key_data:
            return False

        public_key = serialization.load_pem_public_key(
            public_key_data['pem'].encode('utf-8')
        )

        # AdMob signatures use Base64 URL-safe encoding.
        import base64

        signature_bytes = base64.urlsafe_b64decode(
            signature + '=' * (-len(signature) % 4)
        )

        # Verify the ECDSA signature.
        public_key.verify(
            signature_bytes,
            signed_content,
            ec.ECDSA(hashes.SHA256())
        )

        return True

    except (
        StopIteration,
        ValueError,
        TypeError,
        KeyError,
        InvalidSignature,
        requests.RequestException
    ):
        return False