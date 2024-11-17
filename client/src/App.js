import './App.css';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import React, { useEffect, useRef } from "react";
import { pipeline, env } from '@xenova/transformers';

import ApplicationsPage from "./pages/ApplicationsPage";
import ResumesPage from "./pages/ResumesPage";


function App() {
  env.allowLocalModels = false;
  env.useBrowserCache = false;
  const task = 'summarization';
  const model = 'sshleifer/distilbart-xsum-6-6';
  const pipe = useRef(null);

  useEffect(() => {
    (async () => {
      pipe.summarization = await pipeline(task, model);
      const summarization = await pipe.summarization("Ut rutrum purus ut cursus laoreet. Vestibulum et commodo lectus. Praesent blandit augue et egestas dapibus. Etiam risus nibh, auctor quis hendrerit a, suscipit ac elit. Morbi quis enim viverra, scelerisque massa nec, vestibulum elit. Cras et arcu consectetur, fringilla nulla ac, consequat urna. Pellentesque feugiat justo vitae elit pellentesque, a consectetur libero venenatis. Mauris nibh mauris, dictum vitae hendrerit id, rhoncus vel lectus. Vestibulum mollis ante a elementum porttitor. Proin consectetur sagittis dolor in dapibus.");
      console.log(summarization);
    })();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path={'/'} element={<ApplicationsPage />}/>
        <Route path={'/resumes'} element={<ResumesPage pipeline={pipe.summarization} />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
