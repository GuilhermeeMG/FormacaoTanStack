from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.core.paginator import Paginator, EmptyPage
from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate, login
from .models import Member, User, Project, Department
from .serializers import MemberSerializer, MemberListSerializer, UserSerializer, ProjectSerializer, DepartmentSerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def list_members(request):
    members = Member.objects.all()
    
    search = request.GET.get('search', '')
    department = request.GET.get('department', '')
    
    if search:
        members = members.filter(name__icontains=search)
    if department:
        members = members.filter(department__name=department)
        
    serializer = MemberListSerializer(members, many=True, context={'request': request})
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def list_departments(request):
    departments = Department.objects.all()
    serializer = DepartmentSerializer(departments, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def list_projects(request):
    projects = Project.objects.all().order_by('id')

    try:
        page = int(request.GET.get('page', 1))
    except ValueError:
        page = 1

    try:
        page_size = int(request.GET.get('page_size', 8))
    except ValueError:
        page_size = 8

    if page_size <= 0:
        page_size = 8

    paginator = Paginator(projects, page_size)

    try:
        page_obj = paginator.page(page)
    except EmptyPage:
        page_obj = paginator.page(paginator.num_pages if paginator.num_pages > 0 else 1)

    serializer = ProjectSerializer(page_obj.object_list, many=True, context={'request': request})
    return Response({
        'results': serializer.data,
        'count': paginator.count,
        'page': page_obj.number,
        'page_size': page_size,
        'total_pages': paginator.num_pages,
    }, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_member(request, pk):
    member = get_object_or_404(Member, pk=pk)
    serializer = MemberListSerializer(member, context={'request': request})
    print("details")
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_member_projects(request, pk):
    member = get_object_or_404(Member, pk=pk)
    projects = member.projects.all()
    serializer = ProjectSerializer(projects, many=True, context={'request': request})
    print("projects")
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_member_debt(request, pk):
    member = get_object_or_404(Member, pk=pk)
    print("debt")
    return Response({"debt": str(member.debt)}, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def create_member(request):
    serializer = MemberSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        member = serializer.save()
        response_serializer = MemberListSerializer(member, context={'request': request})
        return Response(response_serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT', 'PATCH'])
@permission_classes([AllowAny])
def update_member(request, pk):
    member = get_object_or_404(Member, pk=pk)
    partial = request.method == 'PATCH'
    serializer = MemberSerializer(member, data=request.data, partial=partial, context={'request': request})
    if serializer.is_valid():
        member = serializer.save()
        response_serializer = MemberListSerializer(member, context={'request': request})
        return Response(response_serializer.data, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_profile(request):
    user = get_object_or_404(User, id=request.user.id)
    serializer = UserSerializer(user, context={'request': request})
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(request, username=username, password=password)
    if user is not None:
        login(request, user)
        serializer = UserSerializer(user, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)
    return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
