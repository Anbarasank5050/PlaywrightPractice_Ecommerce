export interface LoginCredentials {
    email:string,
    password : string
}

export interface SignupUser {
    name : string,
    email : string,
    password : string,
    gender: 'Mr' | 'Mrs',
    day : string,
    month : string,
    year : string,
    firstname : string,
    lastname : string,
    company : string,
    address : string,
    country : string,
    state : string,
    city : string,
    zipcode : string,
    mobilenumber : string,
}

export const newSignupUser: SignupUser = {
    name : 'Leonardo',
    email : `leonardo_${Date.now()}@example.com`,
    password : 'Password123',
    gender : 'Mr',
    day : '2',
    month : 'October',
    year : '1990',
    firstname : 'Leonardo',
    lastname : 'DiCaprio',
    company : 'Example Inc.',
    address : '123 Main St',
    country : 'United States',
    state : 'California',
    city : 'Los Angeles',
    zipcode : '90210',
    mobilenumber : '123-456-7890',
}

export const invalidLoginUser : LoginCredentials = {
    email : 'LeoDass@gmail.com',
    password : 'Leo@123'
}

export const validLoginUser : LoginCredentials = {
    email : 'LeoDass12z@gmail.com',
    password : 'Leo@123'
}