const CatFiltering = ({ name, value, onChange, checked, type, className }) => {
  return (
    <div>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        checked={checked}
        className={className}
      />
    </div>
  );
};
export default CatFiltering;
