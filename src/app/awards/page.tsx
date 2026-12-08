import { redirect } from 'next/navigation';

export default function AwardsRedirectPage(): never {
  redirect('/about');
}
