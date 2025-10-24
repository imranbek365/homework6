import * as yup from "yup";


const schema = yup.object().shape({
  password: yup
    .string()
    .required("Обязательное поле")
    .min(6, "Необходимо как минимум 6 символов"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Пароли не совпадают")
    .required("Обязательное поле"),
});

export default schema;