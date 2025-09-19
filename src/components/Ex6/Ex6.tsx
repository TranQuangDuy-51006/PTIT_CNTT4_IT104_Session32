import { useDispatch, useSelector } from "react-redux";

export default function Ex6() {
  const color = useSelector((data: any) => data.color.color);
  const dispatch = useDispatch();
  const handleChange = () => {
    dispatch({ type: color ? "black" : "white" });
  };
  return (
    <>
      <div
        style={{
          backgroundColor: color ? "black" : "white",
          color: color ? "white" : "black",
          width: "100vw",
          height: "100vh",
          position: "fixed",
        }}
      >
        <input type="checkbox" onClick={handleChange} />
        <span>{color ? "Tối" : "Sáng"}</span>
      </div>
    </>
  );
}
