from django.core.management.base import BaseCommand
from levels.models import Level


WORLDS = [
    {
        "name": "Green Meadows",
        "start": 1,
        "end": 10,
        "difficulty": "EASY",
        "grid": 10,
    },
    {
        "name": "Apple Forest",
        "start": 11,
        "end": 20,
        "difficulty": "MEDIUM",
        "grid": 10,
    },
    {
        "name": "Desert Adventure",
        "start": 21,
        "end": 30,
        "difficulty": "MEDIUM",
        "grid": 12,
    },
    {
        "name": "Frozen Kingdom",
        "start": 31,
        "end": 40,
        "difficulty": "HARD",
        "grid": 12,
    },
    {
        "name": "Lava World",
        "start": 41,
        "end": 50,
        "difficulty": "EXPERT",
        "grid": 14,
    },
]


class Command(BaseCommand):

    help = "Create 50 Apple Worm Adventure levels"

    def handle(self, *args, **options):

        created = 0
        updated = 0

        for world in WORLDS:

            for number in range(world["start"], world["end"] + 1):

                grid = world["grid"]

                # Worm starting position
                worm = [
                    {"col": 2, "row": grid // 2},
                    {"col": 1, "row": grid // 2},
                ]

                # Portal position
                portal = {
                    "col": grid - 2,
                    "row": grid // 2,
                }

                # Apple position changes with level
                apple = {
                    "col": grid // 2 + (number % 2),
                    "row": grid // 2,
                    "type": "normal",
                }

                # Add more apples for advanced levels
                apples = [apple]

                if number >= 11:
                    apples.append({
                        "col": grid // 2,
                        "row": 2,
                        "type": "normal",
                    })

                if number >= 21:
                    apples[0]["type"] = "golden"

                if number >= 31:
                    apples.append({
                        "col": grid - 3,
                        "row": 2,
                        "type": "mystery",
                    })

                if number >= 41:
                    apples.append({
                        "col": 2,
                        "row": grid - 3,
                        "type": "mega",
                    })

                # Obstacle arrangement
                walls = []

                obstacle_count = min(2 + number, 20)

                for i in range(obstacle_count):

                    row = 2 + (i % (grid - 4))
                    col = 4 + (i % max(1, grid - 6))

                    position = {
                        "col": col,
                        "row": row,
                    }

                    # Never place walls on worm, apples or portal
                    occupied = (
                        position in worm
                        or position in [
                            {"col": a["col"], "row": a["row"]}
                            for a in apples
                        ]
                        or position == portal
                    )

                    if not occupied:
                        walls.append(position)

                level_data = {
                    "worm": worm,
                    "walls": walls,
                    "apples": apples,
                    "portal": portal,
                }

                defaults = {
                    "title": f"{world['name']} - Level {number}",
                    "world": world["name"],
                    "difficulty": world["difficulty"],
                    "grid_rows": grid,
                    "grid_columns": grid,
                    "level_data": level_data,
                    "target_score": 100 + (number * 10),
                    "move_limit": max(15, 35 - (number // 2)),
                    "is_active": True,
                }

                level, was_created = Level.objects.update_or_create(
                    level_number=number,
                    defaults=defaults,
                )

                if was_created:
                    created += 1
                else:
                    updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Successfully created {created} levels "
                f"and updated {updated} levels."
            )
        )