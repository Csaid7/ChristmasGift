import { Redirect } from 'expo-router';

/** An unknown address opens the welcome screen. */
export default function NotFound() {
  return <Redirect href="/" />;
}
