export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
}

export const employees: Employee[] = [
  {
    id: "101",
    name: "Rahul Sharma",
    role: "Frontend Developer",
    department: "Engineering",
    email: "rahul@example.com",
  },
  {
    id: "102",
    name: "Priya Singh",
    role: "HR Manager",
    department: "Human Resources",
    email: "priya@example.com",
  },
  {
    id: "103",
    name: "Amit Kumar",
    role: "UI/UX Designer",
    department: "Design",
    email: "amit@example.com",
  },
  {
    id: "104",
    name: "Anjali Nair",
    role: "Full Stack Developer",
    department: "Engineering",
    email: "anjali@example.com",
  },
  {
    id: "105",
    name: "Arjun Menon",
    role: "Software Tester",
    department: "Quality Assurance",
    email: "arjun@example.com",
  },
];