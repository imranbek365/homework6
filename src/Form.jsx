
const Form = ({ handleSubmit, register, submitForm, errors }) => {
  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <div>
        <label>Ваш пароль:</label>
        <input
          {...register('password')}
          type="password"
          placeholder="Введите ваш пароль"
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>
        <div>
        <label>Подтверждение пароля:</label>
        <input
          {...register('confirmPassword')}
          type="password" 
          placeholder="Введите ваш номер"
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      </div>
      <div>
        <button type="submit">Войти</button>
      </div>
    </form>
  );
};

export default Form;