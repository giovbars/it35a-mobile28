import {
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonModal,
  IonItem,
  IonInput
} from '@ionic/react';

import './Home.css';

import React, { useState, useRef } from 'react';
import { OverlayEventDetail } from '@ionic/core/components';

const Home: React.FC = () => {
  const [message, setMessage] = useState('');

  const modal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonInputElement>(null);

  const onWillDismiss = (event: CustomEvent<OverlayEventDetail>) => {
    const { data } = event.detail;
    if (data) {
      setMessage(`Hello, ${data}!`);
    }
  };

  const confirm = async () => {
    const inputEl = await input.current?.getInputElement();
    const name = inputEl?.value;

    if (name) {
      setMessage(`Hello, ${name}!`);
      modal.current?.dismiss(name);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Home</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonButton id="open-modal" expand="block">
          Open
        </IonButton>

        <p>{message}</p>

        <IonModal
          ref={modal}
          trigger="open-modal"
          onWillDismiss={onWillDismiss}
        >
          <IonHeader>
            <IonToolbar>
              <IonButtons slot="start">
                <IonButton onClick={() => modal.current?.dismiss()}>
                  Cancel
                </IonButton>
              </IonButtons>

              <IonTitle>Welcome</IonTitle>

              <IonButtons slot="end">
                <IonButton strong onClick={confirm}>
                  Confirm
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Home;