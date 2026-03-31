from decimal import Decimal

from django.core.management.base import BaseCommand
from django.db import transaction

from api.models import Department, Member


DEFAULT_DEPARTMENT = "Tech"


class Command(BaseCommand):
    help = "Create simple seed members named user 1, user 2, ... with no projects."

    def add_arguments(self, parser):
        parser.add_argument(
            "--count",
            type=int,
            default=50,
            help="Number of members to create (default: 50).",
        )

    @transaction.atomic
    def handle(self, *args, **options):
        count = options["count"]
        if count <= 0:
            self.stdout.write(self.style.WARNING("Count must be greater than 0."))
            return

        department, _ = Department.objects.get_or_create(name=DEFAULT_DEPARTMENT)

        created = 0
        for i in range(1, count + 1):
            Member.objects.create(
                name=f"user {i}",
                description="simple description",
                department=department,
                debt=Decimal("0.00"),
            )
            created += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Created {created} members with names user 1..user {count}."
            )
        )
