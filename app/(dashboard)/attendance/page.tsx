'use client';

import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Clock, Search } from 'lucide-react';
import { getStatusColor, formatDate } from '@/lib/utils-helpers';
import { mockEmployees } from '@/lib/data';

export default function AttendancePage() {
  const [records, setRecords] = useState<any[]>([]);
  const [searchEmployee, setSearchEmployee] = useState('');

  // ✅ Fetch attendance from backend
  const fetchAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/attendance");
      setRecords(res.data);
    } catch (err) {
      console.error("Error fetching attendance", err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // ✅ Check-in API
  const handleCheckIn = async (employeeId: string) => {
    try {
      await axios.post(`http://localhost:8080/api/attendance/checkin/${employeeId}`);
      fetchAttendance();
    } catch (err) {
      console.error("Check-in failed", err);
    }
  };

  // ✅ Check-out API
  const handleCheckOut = async (employeeId: string) => {
    try {
      await axios.post(`http://localhost:8080/api/attendance/checkout/${employeeId}`);
      fetchAttendance();
    } catch (err) {
      console.error("Check-out failed", err);
    }
  };

  // 🔍 Filter employees
  const filteredEmployees = mockEmployees.filter((emp) =>
    emp.name.toLowerCase().includes(searchEmployee.toLowerCase())
  );

  // 📊 Stats
  const stats = {
    present: records.filter((r) => r.checkIn && !r.checkOut).length,
    completed: records.filter((r) => r.checkOut).length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Attendance Tracking</h1>
        <p className="text-muted-foreground">Monitor employee check-in and check-out</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Checked In</CardTitle>
            <Clock className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.present}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Clock className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.completed}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle>Employees</CardTitle>

          <div className="flex items-center gap-2 mt-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search employees..."
              value={searchEmployee}
              onChange={(e) => setSearchEmployee(e.target.value)}
              className="flex-1"
            />
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {filteredEmployees.map((employee) => {
              const record = records.find(
                (r) => r.employeeId == employee.id
              );

              return (
                <div
                  key={employee.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">{employee.position}</p>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    {record?.checkIn && (
                      <span className="text-green-600">
                        In: {new Date(record.checkIn).toLocaleTimeString()}
                      </span>
                    )}
                    {record?.checkOut && (
                      <span className="text-blue-600">
                        Out: {new Date(record.checkOut).toLocaleTimeString()}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {!record?.checkIn ? (
                      <Button size="sm" onClick={() => handleCheckIn(employee.id)}>
                        Check In
                      </Button>
                    ) : !record?.checkOut ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleCheckOut(employee.id)}
                      >
                        Check Out
                      </Button>
                    ) : (
                      <Button size="sm" disabled>
                        Done
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Logs</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-2">
            {records.map((r) => (
              <div key={r.id} className="text-sm border-b py-2">
                Employee {r.employeeId} |{" "}
                {r.checkIn && new Date(r.checkIn).toLocaleString()} →{" "}
                {r.checkOut && new Date(r.checkOut).toLocaleString()}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}