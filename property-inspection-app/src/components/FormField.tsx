import {
  FormFieldProps,
  LoginFormFieldProps,
  ForgotPasswordFormFieldProps,
} from "../types/types";

export const RegisterFormField: React.FC<FormFieldProps> = ({
  type,
  placeholder,
  name,
  register,
  error,
  valueAsNumber,
  otherStyles,
}) => (
  <>
    <input
      type={type}
      placeholder={placeholder}
      {...register(name, { valueAsNumber })}
      required
      className={`block bg-[#EAF2ED] w-full h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none ${
        otherStyles ?? "indent-4"
      }`}
    />
    {error && (
      <span className="text-sm text-red-500 inter-normal block my-1">
        {error.message}
      </span>
    )}
  </>
);

export const LoginFormField: React.FC<LoginFormFieldProps> = ({
  type,
  placeholder,
  name,
  register,
  error,
  valueAsNumber,
}) => (
  <>
    <input
      type={type}
      placeholder={placeholder}
      {...register(name, { valueAsNumber })}
      required
      className="bg-[#EAF2ED] w-full md:w-[457px] h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none focus:border-none indent-4"
    />
    {error && (
      <span className="text-sm text-red-500 inter-normal block my-1">
        {error.message}
      </span>
    )}
  </>
);

export const ForgotPasswordFormField: React.FC<
  ForgotPasswordFormFieldProps
> = ({ type, placeholder, name, register, error, valueAsNumber }) => (
  <>
    <input
      type={type}
      placeholder={placeholder}
      {...register(name, { valueAsNumber })}
      className="bg-[#EAF2ED] w-full md:w-[457px] h-[51px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none focus:border-none indent-4"
    />
    {error && (
      <span className="text-sm text-red-500 inter-normal block my-1">
        {error.message}
      </span>
    )}
  </>
);

export const FormTextareaField: React.FC<FormFieldProps> = ({
  placeholder,
  name,
  register,
  error,
  valueAsNumber,
}) => (
  <>
    <textarea
      placeholder={placeholder}
      {...register(name, { valueAsNumber })}
      style={{ resize: "none" }}
      className="bg-[#EAF2ED] w-full md:w-[457px] h-[133px] rounded text-black text-sm inter-normal placeholder:text-black placeholder:inter-bold placeholder:text-sm focus:outline-none focus:border-none p-4"
    />
    {error && (
      <span className="text-sm text-red-500 inter-normal block my-1">
        {error.message}
      </span>
    )}
  </>
);
