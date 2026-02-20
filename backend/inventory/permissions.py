from rest_framework import permissions

class IsManager(permissions.BasePermission):
    """
    Allows access to safe methods for anyone authenticated, 
    but restricts modifications (POST/PUT/DELETE) to Staff or Superusers.
    """
    def has_permission(self, request, view):
        # Allow anyone to view (GET, HEAD, OPTIONS)
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Allow modification if the user is a Staff member or Superuser
        # This is much easier to manage in Django Admin than creating a group
        return (
            request.user and 
            request.user.is_authenticated and 
            (request.user.is_staff or request.user.is_superuser)
        )