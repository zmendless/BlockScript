# Writing BlockScript in TurboWarp

## Your first script

Select a new sprite and open Text. Each example here is a complete snippet for a sprite unless marked Stage. Try one at a time. Apply replaces the selected target’s scripts and declarations, so use a spare sprite or save a copy first.

```text
on flag {
  go to x: 0 y: 0
  repeat 4 {
    move 50 steps
    turn right 90
    wait 0.3
  }
  say "Back home!" for 2 secs
}
```

Click the green flag to apply and run. The sprite walks a square. Change 50 to 100 to double the side length. Click Code to see the blocks.

Write one command per line or separate commands with semicolons. Trailing semicolons are optional and stay where you typed them. Semicolons in quoted text and names stay intact. Braces group the blocks inside a script or loop. Indent the contents to see where each group ends. Leave out the outer `sprite` and `stage` wrappers used in project files.

## Editor shortcuts and suggestions

Open Settings → BlockScript in TurboWarp or use the gear in the bottom right to adjust font size, indentation, whitespace dots and line wrapping. Expand Appearance, Typing and suggestions, or Cursor and motion for more options. Reset preferences restores the defaults. Preferences are saved on this device. Indentation changes affect new lines without rewriting your source.

Enable Auto green flag to apply the selected draft and restart the whole project after your last edit. Run delay defaults to 800 ms. Enter any whole number from 100 to 60000 milliseconds. Empty drafts and compilation errors prevent automatic runs. The option starts off for each project. Leave it off for expensive renders if you prefer to run them manually.

After a typing pause (250 ms by default), the bottom bar shows errors and warnings with line numbers. Checking your draft leaves the project untouched. Fix the error and the bar updates automatically.

Use Ctrl + Left or Right to skip words. Hold Shift as well to select words. Ctrl + L selects a line, Ctrl + / toggles comments, Ctrl + D selects the next match and Alt + Up or Down moves a line.

Type `on f` and press Tab to insert an `on flag` script. Start typing a command or press `Ctrl + Space` to see suggestions. Use the arrow keys to choose, Tab or Enter to insert, and Tab to move between inputs. Escape closes suggestions. The defaults are 20 px and four spaces per indent. Double-click a word to select it. Drag to select text without moving it. Use Ctrl + mouse wheel or Alt + plus or minus to change font size and Alt + 0 to reset. Press F1 for this guide and Escape to close it. Alt + R reloads from blocks after confirming draft removal.

The green flag applies the selected target’s draft before running. If there is an error, fix it and press the flag again. Apply other sprites’ drafts separately. Use Ctrl/⌘ + Enter to apply without starting the project.

## Events and keyboard controls

Each `on` starts a separate script. Click the sprite to reset it. Hold an arrow key to move continuously, or press space to speak.

```text
on click {
  go to x: 0 y: 0
}

on key "space" {
  say "Ready!" for 1 secs
}

on flag {
  forever {
    if key_pressed("right arrow") { change x by 5 }
    if key_pressed("left arrow") { change x by -5 }
  }
}
```

## Variables and a click counter

Declare variables outside scripts. Use `=` to assign, `+=` to add and `-=` to subtract. The declaration keeps its original value during this session. Running a script can change the live value without rewriting your text. Reset it inside `on flag` if you want a fresh start every run.

```text
var clicks = 0

on flag {
  clicks = 0
  show variable clicks
}

on click {
  clicks += 1
  if clicks == 5 {
    say "High five!"
  } else {
    say join("Clicks: ", clicks)
  }
}
```

Sprite variables belong to that sprite. Declare `var score = 0` on the Stage to share it. Sprites can then read and change score without declaring it again. Use backticks around unusual names, as in ``var `high score` = 0``. Use double quotes for literal text.

## Conditions and loops

Use `==` to compare values. Other comparisons are `!=`, `<`, `>`, `<=` and `>=`. Combine conditions with `and`, `or` and `not`. Use parentheses to group calculations.

```text
var seconds = 3

on flag {
  seconds = 3
  while seconds > 0 {
    say seconds
    wait 1
    seconds -= 1
  }
  say "Click anywhere"
  wait until mouse_down
  say "Go!"
}
```

A `while` loop runs as long as its condition is true. A `repeat until` loop runs while its condition is false. Use `forever` for continuous updates, `stop this script` to end one stack or `stop all` to end the project.

## Lists and indexing

The first item has index 1. This example records five dice rolls, then says the first one.

```text
list rolls = []

on flag {
  delete all of rolls
  repeat 5 {
    add random(1, 6) to rolls
  }
  show list rolls
  say rolls[1]
}
```

Use `rolls[1] = 6` to replace the first item, `delete 1 of rolls` to remove it and `insert 4 at 1 of rolls` to insert before it. Read the count with `length(rolls)` or test membership with `contains(rolls, 6)`.

## Messages and the Stage

Stage example. Select Stage before opening Text. This resets a shared variable and sends a message.

```text
var score = 0

on flag {
  score = 0
  broadcast "start" and wait
}
```

Sprite example. Add this to a sprite after applying the Stage example. The message names must match.

```text
on broadcast "start" {
  score += 1
  say score for 1 secs
}
```

With `and wait`, the sender waits for the receiving scripts to finish. Leave it off to continue immediately. The Stage can change backdrops, play sounds and send messages. Put motion and speech on sprites.

## Sensing, math and text

Reporters give you a value to put inside another block. Some are single words like `answer`, `timer`, `mouse_x` and `x_position`. Others take inputs in parentheses.

```text
on flag {
  ask "What is your name?" and wait
  say join("Hello, ", answer) for 2 secs
  repeat until touching(edge) {
    move random(1, 10) steps
  }
  say round(x_position)
}
```

Use `+ - * / %` for arithmetic. The remainder operator `%` makes `7 % 3` equal 1. Try `abs(-5)`, `sqrt(81)`, `letter(1, "cat")`, `length("cat")`, `distance_to(mouse)` or `touching("Sprite2")`.

## Costumes, effects and sounds

Add assets in the Costumes and Sounds tabs first. Replace the quoted names with the exact names shown there.

```text
on click {
  switch costume to "costume1"
  set size to 100
  start sound "Meow"
  repeat 10 {
    change ghost effect by 10
    wait 0.1
  }
  clear graphic effects
}
```

Use `next costume` to animate, `hide` and `show` for visibility, or `play sound "Meow" until done` to wait for playback.

## Custom blocks and reporters

Define a command with `func` and call it by name. Custom blocks normally run without screen refresh. Add `nowarp` to let the screen update during the block.

```text
func walk(steps) nowarp {
  repeat steps {
    move 5 steps
    wait 0.05
  }
}

func double(n): value {
  return n * 2
}

func positive(n): bool {
  return n > 0
}

on flag {
  if positive(3) {
    walk(double(3))
  }
}
```

Here `double(3)` gives 6 and `positive(3)` gives true. Use `: value` for a round reporter and `: bool` for a pointed condition. Parameters are read-only. A local such as `let step = 5` becomes a shared sprite variable named after the function and local. Avoid locals in recursive functions.

## Clones

Click the original sprite to create a temporary copy. The clone moves to a random position and removes itself.

```text
on click {
  create clone of myself
}

on clone {
  go to random
  wait 1
  delete this clone
}
```

## Extensions and Pen

Load Pen in TurboWarp first. In Text, use the extension ID, a dot and the block’s internal name. Put arguments in the order they appear on the block.

```text
on flag {
  pen.clear()
  pen.penDown()
  repeat 4 {
    move 60 steps
    turn right 90
  }
  pen.penUp()
}
```

To look up an unfamiliar block, build a small script in Code and open Text to see its spelling. The editor reads loaded extension definitions automatically. Some custom blocks may be unsupported.

## Reading generated text and fixing errors

- Script positions stay hidden in Text. Arrange scripts in Code before editing.
- `loose { move 10 steps }` is a stack without an event. Click the stack in Code to run it.
- `#` starts a comment. Apply keeps your original source in this session, including comments and blank lines. Editing blocks directly can rebuild the text. A saved .sb3 stores Scratch blocks and current values, so keep a separate text copy for exact formatting across sessions.
- If Apply reports a line, check for a missing closing brace, quote or word. Write `move 10 steps` in full.
- If a name is unknown, check spelling, declaration and scope. Quote messages like `say "hello"` and leave variables unquoted like `say clicks`.
- If the underlying blocks changed, copy your draft before pressing Alt + R. Reload discards the draft. Only applied blocks are saved with the project.
