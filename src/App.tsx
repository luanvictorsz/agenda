import React, { useState, useCallback } from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { calendarOutline, listOutline, addCircleOutline } from 'ionicons/icons';

import Home             from './pages/Home';
import Rotinas          from './pages/Rotinas';
import FormRotina       from './pages/FormRotina';
import BrandSplash      from './components/BrandSplash';
import WelcomeSplash    from './components/WelcomeSplash';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import './theme/variables.css';

setupIonicReact({ mode: 'md' });

// Fluxo: brand → biometric → welcome → app
type Screen = 'brand' | 'biometric' | 'welcome' | 'app';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('brand');

  const handleBrandDone    = useCallback(() => setScreen('biometric'), []);
  const handleBioDone      = useCallback(() => setScreen('welcome'),   []);
  const handleWelcomeDone  = useCallback(() => setScreen('app'),       []);

  return (
    <>
      {screen === 'brand'    && <BrandSplash        onDone={handleBrandDone}   />}
      {screen === 'welcome'  && <WelcomeSplash       onDone={handleWelcomeDone}/>}

      {screen === 'app' && (
        <IonApp>
          <IonReactRouter>
            <IonTabs>
              <IonRouterOutlet>
                <Route exact path="/hoje"     component={Home}       />
                <Route exact path="/rotinas"  component={Rotinas}    />
                <Route exact path="/form"     component={FormRotina} />
                <Route exact path="/form/:id" component={FormRotina} />
                <Route exact path="/">
                  <Redirect to="/hoje" />
                </Route>
              </IonRouterOutlet>

              <IonTabBar slot="bottom">
                <IonTabButton tab="hoje" href="/hoje">
                  <IonIcon icon={calendarOutline} />
                  <IonLabel>HOJE</IonLabel>
                </IonTabButton>

                <IonTabButton tab="add" href="/form">
                  <IonIcon icon={addCircleOutline} />
                  <IonLabel>NOVO</IonLabel>
                </IonTabButton>

                <IonTabButton tab="rotinas" href="/rotinas">
                  <IonIcon icon={listOutline} />
                  <IonLabel>ROTINAS</IonLabel>
                </IonTabButton>
              </IonTabBar>
            </IonTabs>
          </IonReactRouter>
        </IonApp>
      )}
    </>
  );
};

export default App;
