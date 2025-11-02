
import AuthGate from '../components/AuthGate'; import Nav from '../components/Nav'; import BalancesInline from '../components/BalancesInline'
export default function Balances(){ return <AuthGate><Nav /><div className="container"><div className="card"><h2>Balances (with Capital)</h2><BalancesInline /></div></div></AuthGate>}
