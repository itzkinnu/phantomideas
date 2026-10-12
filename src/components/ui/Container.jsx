// Page gutter: 60px at the 1920px design width, scaling down on smaller screens
const Container = ({ as: Tag = "div", className = "", children }) => (
  <Tag
    className={`mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-[3.125%] ${className}`}
  >
    {children}
  </Tag>
);

export default Container;
