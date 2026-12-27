import { organization } from "./site";
import { EditorialHome } from "./editorial-home";
import { EditorialMotion } from "./editorial-motion";
export default function Home() {
  return <EditorialMotion><main id="main" className="editorial-home"><EditorialHome/></main><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,"\\u003c")}}/></EditorialMotion>;
}
