export type ButtonProps = {
    title: string;
    handlePress: () => void;
    containerStyles: string;
    textStyles?: string;
    isLoading?: boolean;
}

export type FormFieldProps = {
    title: string;
    value: string;
    placeholder: string;
    handleChangeText: (e: any) => void;
    otherStyles: string;
    keyboardType?: string;
}

export type SignUpFormProps = {
    first_name: string;
    last_name: string;
    email_address: string;
    home_address: string;
    phone_number: string;
    role: string;
    password: string;
    password_confirmation: string;
}

export type IconProps = {
    icon: any;
    color: string;
    name: string;
    focused: boolean;
}

type PropertyDetailsProps = {
    id: string;
    unit_name: string;
    property_type: string;
    location: string;
    inspector_name: string;
    inspection_date: string;
}

export type CardProps = {
    card: PropertyDetailsProps
}

export type EmptyStateProps = {
    title: string;
    subtitle: string;
} 