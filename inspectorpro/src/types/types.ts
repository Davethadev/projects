import { z, ZodType } from "zod";
import { FieldError, UseFormRegister } from "react-hook-form";

export type FormData = {
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    home_address: string;
    role: string;
    // government_regulatory: string;
    password: string;
    password_confirmation: string;
};

export type LoginFormData = {
    email: string;
    password: string;
};

export type ForgotPasswordFormData = {
    email: string;
};

export type ForgotPasswordFormFieldProps = {
    type: string;
    placeholder: string;
    name: ForgotPasswordFormValidFieldNames;
    register: UseFormRegister<ForgotPasswordFormData>;
    error: FieldError | undefined;
    valueAsNumber?: boolean;
};

export type LoginFormFieldProps = {
    type: string;
    placeholder: string;
    name: LoginFormValidFieldNames;
    register: UseFormRegister<LoginFormData>;
    error: FieldError | undefined;
    valueAsNumber?: boolean;
};

export type FormFieldProps = {
    type: string;
    placeholder: string;
    name: ValidFieldNames;
    register: UseFormRegister<FormData>;
    error: FieldError | undefined;
    valueAsNumber?: boolean;
    otherStyles?: string;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
};

export type FormSelectFieldProps = {
    name: ValidFieldNames;
    register: UseFormRegister<FormData>;
    error: FieldError | undefined;
    valueAsNumber?: boolean;
};

export type ValidFieldNames =
    | "first_name"
    | "last_name"
    | "email"
    | "phone_number"
    | "home_address"
    | "role"
    // | "government_regulatory"
    | "password"
    | "password_confirmation";

export type LoginFormValidFieldNames =
    | "email"
    | "password"

export type ForgotPasswordFormValidFieldNames =
    | "email"

export const UserSchema: ZodType<FormData> = z
    .object({
        first_name: z.string().min(1, "First name is required"),
        last_name: z.string().min(1, "Last name is required"),
        email: z.string().email(),
        phone_number: z.string().regex(/^\d+$/, { message: "Please enter a valid phone number" }),
        home_address: z
            .string()
            .min(1, "Home Address is required"),
        role: z.string(),
        // government_regulatory: z.string(),
        password: z
            .string(),
        password_confirmation: z.string(),
    })
    .refine((data) => data.password === data.password_confirmation, {
        message: "Passwords do not match",
        path: ["password_confirmation"], // path of error
    });

export const UserLoginSchema: ZodType<LoginFormData> = z.object({
    email: z.string().email(),
    password: z
        .string()
})

export const ForgotPasswordFormSchema: ZodType<ForgotPasswordFormData> = z.object({
    email: z.string().email(),
})

type User = {
    id: number;
    owner_name: string;
    sex: string;
    property_location: string;
    phone_number: string;
    email_address: string;
    created_date: string;
    active: string;
};

export type CurrentUserType = {
    currentUser: User | null;
    setCurrentUser(currentUser: User | null): void;
};