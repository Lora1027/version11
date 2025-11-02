
import AuthGate from '../components/AuthGate'; import Nav from '../components/Nav';
export default function Inventory(){ return <AuthGate><Nav /><div className="container"><div className="card">Inventory placeholder. (Your previous v7 package had the full page.)</div></div></AuthGate>}
