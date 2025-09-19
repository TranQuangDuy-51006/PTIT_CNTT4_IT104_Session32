import { useSelector } from "react-redux";

export default function Ex2() {
  const user = useSelector((data: any) => {
    return data.users.users;
  });
  return (
    <>
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th colSpan={2}>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {user.map((item: any) => {
            return (
              <tr>
                <td>{item.id}</td>
                <td>{item.userName}</td>
                <td>{item.gender}</td>
                <td>{item.dateBirth}</td>
                <td>{item.address}</td>
                <td>
                  <button>Sửa</button>
                </td>
                <td>
                  <button>Xóa</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
