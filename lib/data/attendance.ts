import { AttendanceRecord } from '../types';

const today = new Date();
const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
const twoDaysAgo = new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000);

const formatDate = (date: Date) => date.toISOString().split('T')[0];

export const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    employeeId: '1',
    date: formatDate(today),
    checkIn: '09:05',
    checkOut: null,
    status: 'present',
  },
  {
    id: '2',
    employeeId: '2',
    date: formatDate(today),
    checkIn: '09:15',
    checkOut: null,
    status: 'present',
  },
  {
    id: '3',
    employeeId: '3',
    date: formatDate(today),
    checkIn: '09:45',
    checkOut: null,
    status: 'late',
  },
  {
    id: '4',
    employeeId: '4',
    date: formatDate(today),
    checkIn: null,
    checkOut: null,
    status: 'absent',
  },
  {
    id: '5',
    employeeId: '5',
    date: formatDate(today),
    checkIn: '08:55',
    checkOut: '17:30',
    status: 'present',
  },
  {
    id: '6',
    employeeId: '1',
    date: formatDate(yesterday),
    checkIn: '09:00',
    checkOut: '18:00',
    status: 'present',
  },
  {
    id: '7',
    employeeId: '2',
    date: formatDate(yesterday),
    checkIn: '09:20',
    checkOut: '17:45',
    status: 'present',
  },
  {
    id: '8',
    employeeId: '1',
    date: formatDate(twoDaysAgo),
    checkIn: '09:10',
    checkOut: '18:10',
    status: 'present',
  },
];
