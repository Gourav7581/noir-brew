import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';
import { createHeroAnimations } from './animations/heroAnimations';
import { createStoryAnimations } from './animations/storyAnimations';
import { createSignatureAnimations } from './animations/signatureAnimations';
import { createBeanToCupAnimations } from './animations/beanToCupAnimations';
import { createThePerfectPourAnimations } from './animations/thePerfectPourAnimations';
import { createVisitUsAnimations } from './animations/visitUsAnimations';
import { createFooterAnimations } from './animations/footerAnimations';

// DOM tests cover controls and accessibility; GSAP requires a browser layout engine.
jest.mock('./animations/heroAnimations', () => ({ createHeroAnimations: jest.fn(() => jest.fn()) }));
jest.mock('./animations/storyAnimations', () => ({ createStoryAnimations: jest.fn(() => jest.fn()) }));
jest.mock('./animations/signatureAnimations', () => ({ createSignatureAnimations: jest.fn(() => jest.fn()) }));
jest.mock('./animations/beanToCupAnimations', () => ({ createBeanToCupAnimations: jest.fn(() => jest.fn()) }));
jest.mock('./animations/thePerfectPourAnimations', () => ({ createThePerfectPourAnimations: jest.fn(() => jest.fn()) }));
jest.mock('./animations/visitUsAnimations', () => ({ createVisitUsAnimations: jest.fn(() => jest.fn()) }));
jest.mock('./animations/footerAnimations', () => ({ createFooterAnimations: jest.fn(() => jest.fn()) }));

beforeEach(() => {
  jest.clearAllMocks();
  createHeroAnimations.mockImplementation(() => jest.fn());
  createStoryAnimations.mockImplementation(() => jest.fn());
  createSignatureAnimations.mockImplementation(() => jest.fn());
  createBeanToCupAnimations.mockImplementation(() => jest.fn());
  createThePerfectPourAnimations.mockImplementation(() => jest.fn());
  createVisitUsAnimations.mockImplementation(() => jest.fn());
  createFooterAnimations.mockImplementation(() => jest.fn());
  window.matchMedia = jest.fn().mockImplementation(query => ({
    matches: query === '(prefers-reduced-motion: reduce)', media: query,
    addListener: jest.fn(), removeListener: jest.fn(),
    addEventListener: jest.fn(), removeEventListener: jest.fn(),
  }));
  jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  Element.prototype.scrollIntoView = jest.fn();
});

test('unmount cleans up all animation lifecycles', () => {
  const { unmount } = render(<App />);
  const cleanupHero = createHeroAnimations.mock.results[0].value;
  const cleanupStory = createStoryAnimations.mock.results[0].value;
  const cleanupSignature = createSignatureAnimations.mock.results[0].value;
  const cleanupProcess = createBeanToCupAnimations.mock.results[0].value;
  const cleanupPour = createThePerfectPourAnimations.mock.results[0].value;
  const cleanupVisit = createVisitUsAnimations.mock.results[0].value;
  const cleanupFooter = createFooterAnimations.mock.results[0].value;
  unmount();
  expect(cleanupHero).toHaveBeenCalledTimes(1);
  expect(cleanupStory).toHaveBeenCalledTimes(1);
  expect(cleanupSignature).toHaveBeenCalledTimes(1);
  expect(cleanupProcess).toHaveBeenCalledTimes(1);
  expect(cleanupPour).toHaveBeenCalledTimes(1);
  expect(cleanupVisit).toHaveBeenCalledTimes(1);
  expect(cleanupFooter).toHaveBeenCalledTimes(1);
});

test('footer is a page landmark with valid section anchors and inactive social placeholders', () => {
  const { container } = render(<App />);
  const footer = screen.getByRole('contentinfo', { name: 'NOIR BREW footer' });
  expect(container.querySelector('main').nextElementSibling).toBe(footer);
  expect(container.querySelector('main').lastElementChild).toHaveAttribute('id', 'visit');
  const footerScreen = within(footer);
  const navigation = within(footerScreen.getByRole('navigation', { name: 'EXPLORE' }));
  ['Home', 'Our Story', 'Signature Coffee', 'The Process', 'Visit Us'].forEach(name => {
    expect(container.querySelector(navigation.getByRole('link', { name }).getAttribute('href'))).toBeInTheDocument();
  });
  fireEvent.click(navigation.getByRole('link', { name: 'Home' }));
  expect(Element.prototype.scrollIntoView).toHaveBeenLastCalledWith({ behavior: 'instant', block: 'start' });
  const socialLinks = within(footerScreen.getByRole('navigation', { name: 'FOLLOW' })).getAllByRole('link');
  socialLinks.forEach(link => {
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).toHaveAttribute('href', '#footer-follow-title');
    expect(fireEvent.click(link)).toBe(false);
  });
  expect(footerScreen.getByText('© 2026 NOIR BREW. ALL RIGHTS RESERVED.')).toBeVisible();
});

test('Visit Us follows Perfect Pour with hours and an accessible map search', () => {
  const { container } = render(<App />);
  const visitScreen = within(container.querySelector('#visit'));
  expect(container.querySelector('#perfect-pour').nextElementSibling).toHaveAttribute('id', 'visit');
  expect(screen.getByRole('heading', { name: 'Come for the coffee. Stay for the moment.' })).toBeVisible();
  expect(visitScreen.getByText('Jaipur, India')).toBeVisible();
  expect(visitScreen.getByText('MON — SUN')).toBeVisible();
  expect(visitScreen.getByText('08:00 AM')).toHaveAttribute('datetime', '08:00');
  expect(visitScreen.getByText('10:00 PM')).toHaveAttribute('datetime', '22:00');
  const cta = screen.getByRole('link', { name: /Visit NOIR BREW — search Google Maps/i });
  expect(new URL(cta.href).searchParams.get('query')).toBe('NOIR BREW Jaipur India');
  expect(cta).toHaveAttribute('rel', 'noopener noreferrer');
  fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
  const visitLink = screen.getByRole('link', { name: 'VISIT' });
  expect(visitLink).toHaveAttribute('href', '#visit');
  fireEvent.click(visitLink);
  expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
});

test('Perfect Pour follows Bean to Cup and supports accessible playback', () => {
  const { container } = render(<App />);
  expect(container.querySelector('#bean-to-cup').nextElementSibling).toHaveAttribute('id', 'perfect-pour');
  expect(screen.getByRole('heading', { name: 'Where patience becomes flavor.' })).toBeVisible();
  const video = container.querySelector('#espresso-pour-video');
  expect(video).toHaveAttribute('src', '/videos/espresso-pour.mp4');
  expect(video).toHaveAttribute('preload', 'metadata');
  expect(video).toHaveAttribute('playsinline');
  expect(video).not.toHaveAttribute('controls');
  fireEvent.click(screen.getByRole('button', { name: /experience the pour/i }));
  expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  expect(container.querySelector('#pour-film')).toHaveFocus();
  fireEvent.play(video);
  Object.defineProperty(video, 'paused', { configurable: true, value: false });
  fireEvent.click(screen.getByRole('button', { name: 'Pause espresso pouring video' }));
  expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
});

test('Bean to Cup follows the menu with all four stages readable without animation', () => {
  const { container } = render(<App />);
  expect(container.querySelector('#signature-coffee').nextElementSibling).toHaveAttribute('id', 'bean-to-cup');
  expect(screen.getByRole('heading', { name: 'From bean to cup.' })).toBeVisible();
  ['SELECT', 'ROAST', 'BREW', 'ENJOY'].forEach(name => {
    expect(screen.getByRole('heading', { level: 3, name })).toBeVisible();
  });
  expect(screen.getByText('Carefully sourced beans with distinct character.')).toBeVisible();
  expect(screen.getByText('Slow roasting brings out depth, aroma and balance.')).toBeVisible();
  expect(screen.getByText('Precision, patience and the right extraction.')).toBeVisible();
  expect(screen.getByText('Everything comes together in the final cup.')).toBeVisible();
});

test('signature menu follows Story and each discover control reveals its own note', () => {
  const { container } = render(<App />);
  expect(container.querySelector('#story').nextElementSibling).toHaveAttribute('id', 'signature-coffee');
  expect(screen.getByRole('link', { name: 'MENU' })).toHaveAttribute('href', '#signature-coffee');
  ['Espresso', 'Velvet Latte', 'Dark Mocha'].forEach((name, index) => {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    expect(screen.getByLabelText(`${[180, 220, 240][index]} rupees`)).toBeVisible();
    const button = screen.getByRole('button', { name: `Discover ${name} tasting note` });
    const note = document.getElementById(button.getAttribute('aria-controls'));
    expect(note).not.toBeVisible();
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(note).toBeVisible();
    fireEvent.click(button);
    expect(note).not.toBeVisible();
  });
});
afterEach(() => jest.restoreAllMocks());

test('renders hero, valid CTA destination and inline decorative video', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { name: 'Coffee that moves you.' })).toBeInTheDocument();
  const cta = screen.getByRole('link', { name: /explore our coffee/i });
  expect(container.querySelector(cta.getAttribute('href'))).toBeInTheDocument();
  const video = container.querySelector('video');
  expect(container.querySelectorAll('.hero video')).toHaveLength(1);
  expect(video).toHaveAttribute('src', '/videos/coffee-hero.mp4');
  expect(video).toHaveAttribute('playsinline');
  expect(video).not.toHaveAttribute('controls');
  expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
});

test('Story follows Hero and navigation points to the new section', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 2, name: 'Great coffee is never rushed.' })).toBeInTheDocument();
  expect(container.querySelector('.hero').nextElementSibling).toHaveAttribute('id', 'story');
  expect(screen.getByRole('link', { name: 'STORY' })).toHaveAttribute('href', '#story');
  fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
  fireEvent.click(screen.getByRole('link', { name: 'STORY' }));
  expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
});
test('mobile navigation toggles and closes with Escape', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open navigation' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(toggle, { key: 'Escape' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});
