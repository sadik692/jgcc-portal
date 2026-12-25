import type { ReactNode } from 'react';
import { useAuth, type UserRole } from './AuthContext';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleGuard({ allowedRoles, children, fallback }: RoleGuardProps) {
  const { loading, profile } = useAuth();

  if (loading) {
    return <div className="p-6 text-center">যাচাই করা হচ্ছে...</div>;
  }

  if (!profile || !allowedRoles.includes(profile.role)) {
    return (
      fallback ?? (
        <div className="p-6 text-center">
          এই পোর্টালে প্রবেশের অনুমতি আপনার নেই।
        </div>
      )
    );
  }

  return <>{children}</>;
}
