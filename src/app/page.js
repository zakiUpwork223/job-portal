import styles from './page.module.css'
import HomePage from './homePage/page'
import Login from './login/page';
import CreateAccount from './createAccount/page';
import Dashboard from './dashboard/page';
// import EventsPages from './dashboard/pages/EventsPages';
import DashboardHome from './dashboard/pages/home';
import User from './user/page';

const Home = () => {

  return (
    <div className={styles.home}>
      {/* <CreateAccount /> */}
      {/* <DashboardHome /> */}
      {/* <EventsPages /> */}
      {/* <Login /> */}
      {/* <User /> */}
      <HomePage />
      {/* <Dashboard /> */}
    </div>
  )
};

export default Home;