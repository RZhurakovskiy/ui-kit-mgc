import { PageView } from '@/components/PageView';
import { Shell } from '@/components/Shell';

export default function NotFound() {
  return <>
    <a className="mg-sr" href="#dx-page">К содержимому</a>
    <Shell><PageView route="/__not-found" /></Shell>
  </>;
}
