from django.core.management.base import BaseCommand

from api.models import User


class Command(BaseCommand):
    help = (
        "Delete users filtered by username. "
        "Default filter removes users whose username contains 'user'."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--contains",
            type=str,
            default="user",
            help="Delete users where username contains this value (default: user).",
        )
        parser.add_argument(
            "--include-superusers",
            action="store_true",
            help="Also include superusers in deletion.",
        )
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Only print matched users; do not delete.",
        )

    def handle(self, *args, **options):
        contains = options["contains"]
        include_superusers = options["include_superusers"]
        dry_run = options["dry_run"]

        queryset = User.objects.all()

        if contains:
            queryset = queryset.filter(username__icontains=contains)

        if not include_superusers:
            queryset = queryset.exclude(is_superuser=True)

        users_to_delete = list(queryset.order_by("id").values("id", "username"))
        match_count = len(users_to_delete)

        if match_count == 0:
            self.stdout.write(self.style.WARNING("No matching users found."))
            return

        self.stdout.write(f"Matched {match_count} user(s):")
        for item in users_to_delete:
            self.stdout.write(f"- id={item['id']} username={item['username']}")

        if dry_run:
            self.stdout.write(self.style.WARNING("Dry run enabled. No users were deleted."))
            return

        deleted_count, _ = queryset.delete()
        self.stdout.write(
            self.style.SUCCESS(f"Deleted {deleted_count} user record(s) successfully.")
        )
