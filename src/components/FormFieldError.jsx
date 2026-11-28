import { ErrorMessage } from "formik";

const FormFieldError = ({ name }) => {
    return (
        <ErrorMessage
            name={name}
            component="p"
            className="mt-1.5 text-xs text-red-400"
        />
    );
}

export default FormFieldError