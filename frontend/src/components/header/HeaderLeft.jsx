const HeaderLeft = ({ toggle, setToggle }) => {
  return (
    <div className="header-left">
      <img src="/images/logo.svg" alt="logo" className="logo" />

      <div onClick={() => setToggle((prev) => !prev)} className="burger-menu">
        {toggle ? (
          <i className="bi bi-x-lg"></i>
        ) : (
          <i className="bi bi-list"></i>
        )}
      </div>
    </div>
  );
};

export default HeaderLeft;
