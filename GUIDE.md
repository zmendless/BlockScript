# BlockScript guide

[Port an existing project](#port-an-existing-project) · [Map blocks to text](#map-blocks-to-text) · [Your first script](#your-first-script) · [Editor shortcuts and suggestions](#editor-shortcuts-and-suggestions) · [Events and keyboard controls](#events-and-keyboard-controls) · [Variables and a click counter](#variables-and-a-click-counter) · [Scope and starting values](#scope-and-starting-values) · [Conditions and loops](#conditions-and-loops) · [Lists and indexing](#lists-and-indexing) · [Port a loop over a list](#port-a-loop-over-a-list) · [Messages and the Stage](#messages-and-the-stage) · [Startup order and timing](#startup-order-and-timing) · [Sensing, math and text](#sensing-math-and-text) · [Costumes, effects and sounds](#costumes-effects-and-sounds) · [Custom blocks and reporters](#custom-blocks-and-reporters) · [Worked example · Mandelbrot](#worked-example--mandelbrot) · [Clones](#clones) · [Clone state and cleanup](#clone-state-and-cleanup) · [Extensions and Pen](#extensions-and-pen) · [Missing extensions and menus](#missing-extensions-and-menus) · [Reading generated text and fixing errors](#reading-generated-text-and-fixing-errors) · [Verify the finished port](#verify-the-finished-port)

## Port an existing project

Start with a copy of the original .sb3. Open it in TurboWarp and run it once before changing anything. Note the starting scene, the keys you press and one result you can reproduce, such as the score after a single hit. Save that copy under a new name.

1. Select the Stage, then Text. BlockScript translates the selected target automatically. A target is the Stage or one sprite. You can open just one sprite in Text and leave the rest in blocks.
2. Read the Stage declarations and startup scripts. Write down which broadcasts start the game, which lists hold data and which variables other sprites read. Keep the extensions, costumes, sounds and project settings in the original project.
3. Pick one sprite. Switch between Code and Text to match each event to its stack. Find its custom blocks before moving any calls. Keep the entire target in the editor when making a change.
4. Change one visible value, such as a wait time. Press Ctrl/⌘ + Enter, switch to Code and inspect the edited block. Click the green flag and repeat your baseline test.
5. Apply each edited target separately. Save a new .sb3, reopen it and test again. Keep a separate text copy if you care about formatting or source comments.

The Text tab edits the selected target in place. Pasting a short example over existing text can remove other scripts and declarations. Use an empty sprite for the examples below. A whole-project text export can include stage and sprite wrappers, but it does not replace your asset archive.

## Map blocks to text

Read a stack from the top down. An event hat becomes an `on` line. A command gets its own line. The mouth of a C-shaped block becomes a pair of braces. A round input takes a value or reporter. A pointed input takes a condition.

For example, put a repeat under the green flag, put a touching test inside the repeat and put movement after the test. The closing brace before the move keeps movement inside the loop but outside the condition.

```text
on flag {
    repeat 10 {
        if touching(mouse) {
            say "Found you!"
        }
        move 5 steps
    }
}
```

To check the spelling of a block, drag one onto a spare sprite in Code. Choose the same dropdown option and plug in the same kind of input as the original. Open Text and compare the result. A detached stack appears inside `loose` and will need an event to run on the flag.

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

## Scope and starting values

A Stage variable is shared. A sprite variable belongs to the sprite and each clone gets its own copy. When moving scripts to another sprite, recreate the sprite-only declarations there. For shared data, apply the Stage declaration first. Check every reader before renaming or removing shared data.

A declaration describes stored data. If a render ends with `i` equal to 100, saving and reopening can show `var i = 100`. Put `i = 0` at the start of the calculation to reset it on every call. Reset a high score only when you mean to erase it.

Use a parameter for an input. Use a sprite variable for working data shared across scripts. Use `let` inside a function for a temporary name. It compiles to sprite storage, so a name like ``var `draw.row` = 0`` can appear after conversion. Two simultaneous calls on the same sprite can overwrite that storage. Recursive calls need their own inputs or an explicit list used as a stack.

A parameter named `x` hides a variable named `x`. In an expression, `var x` reads the hidden variable. If a variable is named `timer`, use `timer()` for the sensing reporter. Keep generated backticks around names containing spaces, punctuation or keywords. Double quotes produce a string instead.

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

## Port a loop over a list

A common stack sets an index to 1, reads an item, then increments the index. Keep the increment inside the loop. This script should say 12. An empty list should give 0.

```text
list samples = [3, 4, 5]
var total = 0
var i = 1

on flag {
    total = 0
    i = 1
    repeat length(samples) {
        total += samples[i]
        i += 1
    }
    say total
}
```

Use `index_of(4, samples)` to find the first matching item. It returns 2 here and 0 for a missing item. When deleting items, work backwards or keep the index still after a deletion. The next item slides into the same position. Keep large imported lists in the project and check their lengths before and after edits.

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

## Startup order and timing

The two scripts above should say 1 on each run. If both used `on flag`, the sprite could read the score before the Stage reset it. Put setup in one place and send a message when it finishes.

Use `broadcast "start"` to continue immediately. Add `and wait` when the next command needs the receivers to finish. A receiver with a forever loop can keep the sender waiting indefinitely. Check clones too, since they can receive the same message.

When a port runs at the wrong speed, compare the original project’s frame rate, turbo mode and custom block refresh settings. A loop counting frames behaves differently from a timer measured in seconds.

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

## Worked example · Mandelbrot

Start with a single point before drawing a whole image. This reporter counts iterations until a point escapes a circle of radius 2. It returns -1 if the point stays inside for 100 iterations.

```text
var zx = 0
var zy = 0
var nextX = 0
var i = 0

func escape(cx, cy): value {
    zx = 0
    zy = 0
    i = 0
    repeat 100 {
        nextX = zx * zx - zy * zy + cx
        zy = 2 * zx * zy + cy
        zx = nextX
        i += 1
        if zx * zx + zy * zy > 4 {
            return i
        }
    }
    return -1
}

on flag {
    say escape(0, 0) for 1 secs
    say escape(1, 0)
}
```

Expect -1, then 3. For the second point the real part goes from 0 to 1, then 2, then 5. The strict `>` matters. Using `>=` would stop at 2. Save the new x value separately so both calculations use the previous coordinates.

To draw the result, load Pen and test one row. Convert stage pixels to inputs with expressions like `x_position * zoom - centerX` after declaring your scale and offset. Lift the pen before moving back to the left edge. A 480 by 360 image can take over 17 million iterations. Keep the point calculation fast, use a `nowarp` outer loop and yield between rows. Leave Auto green flag off while tuning it.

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

## Clone state and cleanup

Set sprite-only values before creating a clone when the clone needs a starting position, speed or ID. The clone inherits those values at creation. A Stage variable used as an ID would change for every clone when the next one spawns.

Test with two clones that move at different speeds. If both change together, check variable scope. If later clones stop appearing, check that every exit path reaches `delete this clone`. Hiding a clone leaves its scripts running.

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

## Missing extensions and menus

If a project cannot open as text, keep the original blocks. Identify the affected sprite and the extension named in the error. Check that the original extension is present and trusted before loading it. An unknown extension URL can run someone else’s code.

The editor reads definitions from the running TurboWarp project. An offline converter may lack the same definitions. Try a single block in a copy of the project. Keep the generated extension ID, capitalization and input order. If that block still fails, keep the affected target in Code and report the block name and a minimal example.

Dropdowns can look like ordinary strings. For example, `go to mouse` selects the pointer, while `go to "mouse"` refers to a sprite named mouse. Check exact costume, backdrop, message and sound names after moving a stack.

A custom block defined with My Blocks belongs to one target. Copy its definition with its callers. Keep the generated parameter order, boolean inputs and return shape. An extension call such as `pen.clear()` instead needs the matching extension loaded.

## Reading generated text and fixing errors

- Script positions stay hidden in Text. Arrange scripts in Code before editing.
- `loose { move 10 steps }` is a stack without an event. Click the stack in Code to run it.
- `#` starts a comment. Apply keeps your original source in this session, including comments and blank lines. Editing blocks directly can rebuild the text. A saved .sb3 stores Scratch blocks and current values, so keep a separate text copy for exact formatting across sessions.
- If Apply reports a line, check for a missing closing brace, quote or word. Write `move 10 steps` in full.
- If a name is unknown, check spelling, declaration and scope. Quote messages like `say "hello"` and leave variables unquoted like `say clicks`.
- If the underlying blocks changed, copy your draft before pressing Alt + R. Reload discards the draft. Only applied blocks are saved with the project.

## Verify the finished port

- Start twice. Check resets, saved data, initial costumes, visibility and pen marks.
- Try each input, including holding a key, clicking a clone and switching backdrops. Compare the order of events with your original.
- Check first and last list items, empty lists, zero values and boundary comparisons. Test custom reporters separately before putting them back inside a large loop.
- Inspect Code for detached stacks and missing inputs. Compare the Stage and each changed sprite. Undo in Text changes the draft. Apply it again to update the blocks.
- Save, close and reopen the copy. Confirm that extensions load, assets play and the same input still produces the expected result. Keep the original until that check passes.
