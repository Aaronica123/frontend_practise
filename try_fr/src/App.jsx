import './App.css'
import "@radix-ui/themes/styles.css"
import {Theme} from "@radix-ui/themes"
import Login from './form/login'
import Log_crd from './form/log_card';
import Log2 from './form/log_1';
import Tst from './ui/toast';
import Test from './ui/toast/test';
import Tost from './ui/toast/new_toast';
import Log_crd_main from './form/log';
import Context from './secure/app_context';
function App() {

  return (
    <>
     <Theme>
      {/* <Login/> */}
      {/* <Log_crd/> */}
      {/* <Log2/> */}
      {/* <Test/> */}
      <Tost>
        <Log_crd_main/>
      </Tost>
      <Context>
        
      </Context>
     </Theme>
    </>
  )
}

export default App
