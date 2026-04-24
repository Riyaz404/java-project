'use client';

import { useEffect, useState } from "react";
import { getEmployees, createEmployee, deleteEmployee } from "@/lib/services/employeeService";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Search, Trash2, Edit2 } from 'lucide-react';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils-helpers';
import { Employee } from '@/lib/types';
import { EmployeeModal } from '@/components/employee-modal';

export default function EmployeesPage() {
 const [employees, setEmployees] = useState<Employee[]>([]);
const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.position.toLowerCase().includes(search.toLowerCase())
  );
   const fetchEmployees = async () => {
    try {
      const data = await getEmployees();

      const mapped = data.map((emp: any) => ({
        id: emp.id,
        name: emp.name,
        email: emp.email,
        position: emp.role,
        department: "General",
        salary: emp.salary,
        joinDate: new Date(),
        status: "active",
      }));

      setEmployees(mapped);
    } catch (err) {
      console.error("Error fetching employees", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddEmployee = (data: Omit<Employee, 'id' | 'status'>) => {
    const newEmployee: Employee = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'active',
    };
    setEmployees([...employees, newEmployee]);
    setIsModalOpen(false);
  };

  const handleEditEmployee = (data: Omit<Employee, 'id' | 'status'>) => {
    if (editingEmployee) {
      setEmployees(
        employees.map((emp) =>
          emp.id === editingEmployee.id ? { ...emp, ...data } : emp
        )
      );
      setEditingEmployee(null);
      setIsModalOpen(false);
    }
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  const handleOpenModal = (employee?: Employee) => {
    setEditingEmployee(employee || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
  };
if (loading) return <p className="p-6">Loading employees...</p>;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Employees</h1>
          <p className="text-muted-foreground">
            Manage your employee database
          </p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="h-4 w-4 mr-2" />
          Add Employee
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
          <div className="flex items-center gap-2 mt-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or position..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left font-semibold py-3 px-4">Name</th>
                  <th className="text-left font-semibold py-3 px-4">Email</th>
                  <th className="text-left font-semibold py-3 px-4">Position</th>
                  <th className="text-left font-semibold py-3 px-4">Department</th>
                  <th className="text-right font-semibold py-3 px-4">Salary</th>
                  <th className="text-left font-semibold py-3 px-4">Join Date</th>
                  <th className="text-left font-semibold py-3 px-4">Status</th>
                  <th className="text-center font-semibold py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => (
                    <tr key={employee.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{employee.name}</td>
                      <td className="py-3 px-4">{employee.email}</td>
                      <td className="py-3 px-4">{employee.position}</td>
                      <td className="py-3 px-4">{employee.department}</td>
                      <td className="py-3 px-4 text-right">
                        {formatCurrency(employee.salary)}
                      </td>
                      <td className="py-3 px-4">{formatDate(employee.joinDate)}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                          {employee.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleOpenModal(employee)}
                            className="p-1 hover:bg-muted rounded"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteEmployee(employee.id)}
                            className="p-1 hover:bg-destructive/10 hover:text-destructive rounded"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-muted-foreground">
                      No employees found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <EmployeeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={editingEmployee ? handleEditEmployee : handleAddEmployee}
        initialData={editingEmployee}
        title={editingEmployee ? 'Edit Employee' : 'Add New Employee'}
      />
    </div>
  );
}
