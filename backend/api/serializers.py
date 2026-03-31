from rest_framework import serializers
from .models import User, Project, Member, Department

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = ['id', 'name']

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ['id', 'name', 'description']

class MemberListSerializer(serializers.ModelSerializer):
    department = DepartmentSerializer(read_only=True)

    class Meta:
        model = Member
        fields = ['id', 'name', 'image', 'description', 'department']

class MemberSerializer(serializers.ModelSerializer):
    projects = ProjectSerializer(many=True, read_only=True)
    department = DepartmentSerializer(read_only=True)
    project_ids = serializers.PrimaryKeyRelatedField(
        queryset=Project.objects.all(), source='projects', many=True, write_only=True, required=False
    )
    department_id = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(), source='department', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Member
        fields = ['id', 'name', 'image', 'description', 'debt', 'projects', 'project_ids', 'department', 'department_id']

class UserSerializer(serializers.ModelSerializer):
    favorite_members = MemberSerializer(many=True, read_only=True)
    department = DepartmentSerializer(read_only=True)
    favorite_member_ids = serializers.PrimaryKeyRelatedField(
        queryset=Member.objects.all(), source='favorite_members', many=True, write_only=True, required=False
    )
    department_id = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(), source='department', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'favorite_members', 'favorite_member_ids', 'department', 'department_id']
