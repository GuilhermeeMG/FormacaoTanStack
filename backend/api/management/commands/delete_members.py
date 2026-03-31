from django.core.management.base import BaseCommand

from api.models import Member


class Command(BaseCommand):
    help = (
        "Delete members filtered by name. "
        "Default filter removes members whose name contains 'user'."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--contains",
            type=str,
            default="user",
            help="Delete members where name contains this value (default: user).",
        )
        parser.add_argument(
            "--dry-run",
            action="store_true",
            help="Only print matched members; do not delete.",
        )

    def handle(self, *args, **options):
        contains = options["contains"]
        dry_run = options["dry_run"]

        queryset = Member.objects.all()

        if contains:
            queryset = queryset.filter(name__icontains=contains)

        members_to_delete = list(queryset.order_by("id").values("id", "name"))
        match_count = len(members_to_delete)

        if match_count == 0:
            self.stdout.write(self.style.WARNING("No matching members found."))
            return

        self.stdout.write(f"Matched {match_count} member(s):")
        for item in members_to_delete:
            self.stdout.write(f"- id={item['id']} name={item['name']}")

        if dry_run:
            self.stdout.write(
                self.style.WARNING("Dry run enabled. No members were deleted.")
            )
            return

        deleted_count, _ = queryset.delete()
        self.stdout.write(
            self.style.SUCCESS(
                f"Deleted {deleted_count} member record(s) successfully."
            )
        )
