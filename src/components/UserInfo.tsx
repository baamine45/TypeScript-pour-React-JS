import react from "react";
type  UserInfoProps = {
  name: string;
  age: number;
};

export default function UserInfo({ name, age }: UserInfoProps) {
  return (
    <div>
      <h1>Nom : {name}</h1>
      <h2>Âge : {age} ans</h2>
    </div>
  );
}