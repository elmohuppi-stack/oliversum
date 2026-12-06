// Own symbols for the bodies, in the spirit of the classic planet signs (stroke icons, 24x24).
(function () {
  const M = (window.M = window.M || {});
  M.SYMBOLS = {
    // Sonne: disc with eight short rays
    sun: '<circle cx="12" cy="12" r="4.6"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    // Glutstein: circle with a volcano and a rising plume
    lava: '<circle cx="12" cy="13.5" r="8"/><path d="M6.5 18l3.6-6h3.8l3.6 6"/><path d="M12 12c-1.4-2.2 1.4-3.4 0-6"/>',
    // Grünhafen: circle with a wave, standing on a cross (home)
    home: '<circle cx="12" cy="9" r="6.2"/><path d="M7.4 9.6c1.5-1.6 3.1-1.6 4.6 0s3.1 1.6 4.6 0"/><path d="M12 15.2v7M8.6 18.8h6.8"/>',
    // Kiesel: crescent with a pebble
    moon: '<path d="M14.5 3.8a8.4 8.4 0 1 0 0 16.4a6.6 6.6 0 0 1 0-16.4z"/><circle cx="17.6" cy="12" r="1.3"/>',
    // Dünenkamm: circle with two dune crests
    desert: '<circle cx="12" cy="12" r="8.4"/><path d="M4.6 14.6c2.4-3 4.9-3 7.4 0s5 3 7.4 0"/><path d="M7.6 9.6c1.5-1.8 3.1-1.8 4.6 0"/>',
    // Frostkern: circle with a six-armed ice star
    ice: '<circle cx="12" cy="12" r="8.4"/><path d="M12 6.2v11.6M7 9.1l10 5.8M7 14.9l10-5.8"/><path d="M10.6 6.9L12 8.3l1.4-1.4M10.6 17.1L12 15.7l1.4 1.4"/>',
    // Ringfels: small disc in a tilted ring, with a rock tip on top
    ringed: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-18 12 12)"/><path d="M10.6 7.3L12 4.6l1.4 2.7"/>',
    // Wanderer: head with three trailing streaks
    comet: '<circle cx="16.4" cy="7.6" r="3.4"/><path d="M13.8 10.2L4 20M12.6 8.4L5.6 14.6M15.6 11L10.6 19.6"/>',
  };
})();
