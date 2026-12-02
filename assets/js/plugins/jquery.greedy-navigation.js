/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

(function () {
  var $nav = $('#site-nav');
  var $button = $nav.find('button');
  var $visible = $nav.find('.visible-links');
  var $overflow = $nav.find('.hidden-links');
  if (!$button.length) return;

  function setExpanded(expanded) {
    $button.attr('aria-expanded', String(expanded)).toggleClass('close', expanded);
    $overflow.toggleClass('hidden', !expanded);
  }

  function updateNav() {
    $overflow.children().appendTo($visible);
    $button.addClass('hidden');
    setExpanded(false);

    var width = $nav.width();
    if ($visible.outerWidth() <= width) return;

    $button.removeClass('hidden');
    var available = width - $button.outerWidth(true);
    while ($visible.outerWidth() > available && $visible.children().length > 1) {
      $visible.children().last().prependTo($overflow);
    }
  }

  $button.on('click', function () {
    setExpanded($overflow.hasClass('hidden'));
  });

  $nav.on('click', 'a', function () {
    setExpanded(false);
  });

  $nav.on('keydown', function (event) {
    if (event.key === 'Escape' && !$overflow.hasClass('hidden')) {
      setExpanded(false);
      $button.focus();
    }
  });

  $(document).on('click focusin', function (event) {
    if (!$nav[0].contains(event.target)) setExpanded(false);
  });

  $(window).on('resize', updateNav);
  updateNav();
})();
