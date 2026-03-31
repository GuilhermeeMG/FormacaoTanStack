from django.core.management.base import BaseCommand
from django.db import transaction

from api.models import Project


class Command(BaseCommand):
    help = "Create projects named project 1..N with description 1..N."

    def add_arguments(self, parser):
        parser.add_argument(
            "--count",
            type=int,
            default=30,
            help="Number of projects to create or update (default: 30).",
        )
        parser.add_argument(
            "--start",
            type=int,
            default=1,
            help="Starting index for project naming (default: 1).",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        count = options["count"]
        start = options["start"]

        if count <= 0:
            self.stdout.write(self.style.WARNING("Count must be greater than 0."))
            return

        if start <= 0:
            self.stdout.write(self.style.WARNING("Start must be greater than 0."))
            return

        created = 0
        updated = 0

        for index in range(start, start + count):
            name = f"project {index}"
            description = f"description {index}"

            _, was_created = Project.objects.update_or_create(
                name=name,
                defaults={"description": description},
            )

            if was_created:
                created += 1
            else:
                updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Seed completed. Created: {created}, Updated: {updated}, Total processed: {count}."
            )
        )
