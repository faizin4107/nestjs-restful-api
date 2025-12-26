export class ContactResponse {
  id: number;
  first_name: string;
  last_name?: string;
  email?: string;
  phone?: string;
}

export class CreateContactRequest {
  first_name: string;
  last_name?: string;
  email?: string;
  phone?: string;
}

// export interface CreateContactRequest2 {
//     first_name: string;
//     last_name?: string;
//     email?: string;
//     phone?: string;
// }

export class UpdateContactRequest {
  id: number;
  first_name: string;
  last_name?: string;
  email?: string;
  phone?: string;
}

export class SearchContactRequest {
  name?: string;
  email?: string;
  phone?: string;
  page: number;
  size: number;
}

export class ContactNameFilter {
  OR: Array<
    { first_name: { contains?: string } } | { last_name: { contains?: string } }
  >;
}

export class ContactEmailFilter {
  OR: Array<{ email: { contains?: string } }>;
}

export class ContactPhoneFilter {
  OR: Array<{ phone: { contains?: string } }>;
}
