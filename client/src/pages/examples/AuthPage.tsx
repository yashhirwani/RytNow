import AuthPage from "../AuthPage";

export default function AuthPageExample() {
  return <AuthPage onAuth={(data) => console.log("Auth:", data)} />;
}
