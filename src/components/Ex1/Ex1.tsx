import { useSelector } from "react-redux";

export default function Ex1() {
  const user = useSelector((data: any) => {
    return data.users.users[0];
  });
  return (
    <div>
      <h4>Thông tin cá nhân</h4>
      <p>Id:{user.id}</p>
      <p>Họ và tên:{user.userName}</p>
      <p>Giới tính:{user.gender}</p>
      <p>Ngày sinh:{user.dateBirth}</p>
      <p>Địa chỉ:{user.address}</p>
    </div>
  );
}
