export interface Courses {
  name: string;
  endDate: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Resume {
  name: string;
  role: string;
  age: number;
  email: string;
  phone: string;
  adress: string;

  summary: string;
  education: string;
  graduation: string;
  courses: Courses[];
  experiences: Experience[];
}
