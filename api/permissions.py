from rest_framework import permissions
from rest_framework.request import Request
from django.db import models


class IsOwner(permissions.BasePermission):
    """
    Custom permission to only allow owners of an object to view or edit it.
    Assumes the model has a `user` field.
    """
    def has_object_permission(self, request: Request, view, obj: models.Model) -> bool:
        return obj.user == request.user


class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Object-level permission to only allow owners of an object to edit it.
    Assumes the model has a `user` field.
    """
    def has_object_permission(self, request: Request, view, obj: models.Model) -> bool:
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.user == request.user
