export interface EmployeeResp {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    birthDate: string;
    basicSalary: string;
    status: string;
    group: string;
    description: string;
}

export interface Pagination {
    currentPage: number;
    rowsPerPage: number;
    totalRows: number;
    totalPages: number;
}

export interface EmployeeList {
    data: Array<EmployeeResp>;
    pagination: Pagination;
}
