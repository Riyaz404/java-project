import { mockEmployees, mockAttendance, mockLeaves } from './data';
import { Employee, AttendanceRecord, LeaveRequest } from './types';

export function getTodayPresent(): number {
  const today = new Date().toISOString().split('T')[0];
  return mockAttendance.filter(
    (record) => record.date === today && record.status === 'present'
  ).length;
}

export function getTotalSalary(): number {
  return mockEmployees.reduce((sum, emp) => sum + emp.salary, 0);
}

export function getPendingLeaves(): number {
  return mockLeaves.filter((leave) => leave.status === 'pending').length;
}

export function getEmployeeById(id: string): Employee | undefined {
  return mockEmployees.find((emp) => emp.id === id);
}

export function getEmployeeAttendance(employeeId: string): AttendanceRecord[] {
  return mockAttendance.filter((record) => record.employeeId === employeeId);
}

export function getEmployeeLeaves(employeeId: string): LeaveRequest[] {
  return mockLeaves.filter((leave) => leave.employeeId === employeeId);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    present: 'bg-green-100 text-green-800',
    absent: 'bg-red-100 text-red-800',
    late: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    rejected: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}
