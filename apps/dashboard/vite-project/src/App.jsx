import { Route,Routes } from "react-router-dom"

import Overview from "./pages/Overview"
import Projects from "./pages/Projects"
import Deployment from "./pages/Deployment"
import Servers from "./pages/Servers"
import MainLayout from "./layout/MainLayout"
import Enviroments from "./pages/Enviroments"




function App() {
 return<>
 
<Routes>
 <Route element={<MainLayout/>}>
 <Route path="/" element={<Overview/>}/>

 <Route path="/projects" element={<Projects/>}/>

   <Route path="/deployments" element={<Deployment />} />

      <Route path="/servers" element={<Servers />} />
      <Route path="/enviroments" element={<Enviroments/>}/>
         

</Route>

</Routes>


 
 
 </>
}

export default App