import { AuthenticationRedirectHandler } from "../blocks/home/authentication-redirect-handler";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.root}>
      <AuthenticationRedirectHandler className={styles.authenticationRedirectHandler} />
    </div>
  );
}
