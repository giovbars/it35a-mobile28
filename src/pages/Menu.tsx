import {
  IonButton,
  IonIcon,
  IonContent,
  IonHeader,
  IonItem,
  IonMenu,
  IonMenuToggle,
  IonPage,
  IonRouterOutlet,
  IonSplitPane,
  IonTitle,
  IonToolbar
} from "@ionic/react";

import { Redirect, Route } from "react-router-dom"; // ✅ FIXED
import { homeOutline, logOutOutline } from "ionicons/icons";
import Home from "./Home";

const Menu: React.FC = () => {

  const path = [
    { name: 'Home', url: '/app/home', icon: homeOutline }
  ];

  return (
    <IonPage>
      <IonSplitPane contentId="main">

        <IonMenu contentId="main">
          <IonHeader>
            <IonToolbar>
              <IonTitle>Menu</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>

            {path.map((item, index) => (
              <IonMenuToggle key={index} autoHide={false}>
                <IonItem routerLink={item.url} routerDirection="forward">
                  <IonIcon icon={item.icon} slot="start" />
                  {item.name} {/* ✅ FIXED TEXT POSITION */}
                </IonItem>
              </IonMenuToggle>
            ))}

            <IonButton routerLink="/" routerDirection="back" expand="full">
              <IonIcon icon={logOutOutline} slot="start" />
              Logout
            </IonButton>

          </IonContent>
        </IonMenu>

        <IonRouterOutlet id="main">
          <Route exact path="/app/home" component={Home} /> {}
          <Route exact path="/app">
            <Redirect to="/app/home" /> {}
          </Route>
        </IonRouterOutlet>

      </IonSplitPane>
    </IonPage>
  );
};

export default Menu;