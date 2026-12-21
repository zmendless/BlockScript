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

Many lines can be written the way you would guess. Each one makes exactly the same block as the usual spelling, and text made from blocks always uses the usual spelling.

- Variables can use Scratch's wording: `set score to 0`, `change score by 1`.
- Sprite values work like variables: `size = 50`, `size += 10`, `direction = 90`, `direction -= 15`, `ghost = 50`, `brightness += 10`, `volume = 80`, `pitch += 10`, `costume = "walk"`, `backdrop = "night"`. Reading `x` or `y` gives the position. A variable, input or function with the same name always wins.
- Wording: `wait 1 seconds`, `say "Hi" for 2 seconds`, `move 10`, `turn right 90 degrees`, `go to 0, 0`, `go to (0, 0)`, `repeat 10 times`, `play sound "pop"`, `ask "Name?"`, `if on edge bounce`, `clear effects`.
- Conditions: `=` compares like Scratch's own block, `&&`, `||` and `!` mean and, or and not, `then` and `do` may come before the brace, and `elif` or `elseif` mean `else if`.
- Events in Scratch's words: `when green flag clicked`, `when this sprite clicked`, `when key "space" pressed`, `when I receive "start"`, `when I start as a clone`.
- C and JavaScript loops: `for (var i = 0; i < 10; i++) { }`, and `var x = 1` inside code makes a local like `let`.
- `function`, `def` and `fn` mean `func`. `pick_random`, `len` and `ceil` mean `random`, `length` and `ceiling`.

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

Open Settings → BlockScript in TurboWarp or use the gear in the bottom right to adjust font size, indentation, whitespace dots and line wrapping. Expand Appearance, Typing and suggestions, or Cursor and motion for more options. Reset preferences restores the defaults. Preferences are saved on this device and apply to every project. Export project as BlockScript (.bt) saves the whole project as one text file: its extensions, the Stage and every sprite, each as the Text tab shows it, including unapplied drafts. Costumes and sounds stay in the .sb3. Import BlockScript file (.bt) does the reverse: it checks the whole file first and changes nothing if any line has an error, then asks before replacing the code of the Stage and each sprite named in the file. Sprites the project doesn't have are listed and skipped. Indentation changes affect new lines without rewriting your source.

Enable Auto green flag to apply the selected draft and restart the whole project after your last edit. Run delay defaults to 800 ms. Enter any whole number from 100 to 60000 milliseconds. Empty drafts and compilation errors prevent automatic runs. Like the other preferences, it stays on for every project until you turn it off. Leave it off for expensive renders if you prefer to run them manually.

After a typing pause (250 ms by default), the bottom bar shows errors and warnings with line numbers. Checking your draft leaves the project untouched. Fix the error and the bar updates automatically.

Use Ctrl + Left or Right to skip words. Hold Shift as well to select words. Ctrl + L selects a line, Ctrl + / toggles comments, Ctrl + D selects the next match and Alt + Up or Down moves a line.

Type `on f` and press Tab to insert an `on flag` script. Start typing a command or press `Ctrl + Space` to see suggestions. Use the arrow keys to choose, Tab or Enter to insert, and Tab to move between inputs. Escape closes suggestions. The defaults are 20 px and four spaces per indent. Double-click a word to select it. Drag to select text without moving it. Use Ctrl + mouse wheel or Alt + plus or minus to change font size and Alt + 0 to reset. Press F1 for this guide and Escape to close it. Alt + R reloads from blocks after confirming draft removal.

Press F12 to jump to where the name under the cursor is declared. Shift + F12 lists the lines that use it. F2 selects every use of it, so typing renames them all at once; press Escape when done. These work for the variables, lists, functions, macros and inputs declared in the open text.

Errors are underlined in red and warnings in yellow; point at one to read it. Warnings mark a variable nothing uses, a line after `forever` or `stop` that can never run, and three things that hang the screen in a function that runs without screen refresh, where TurboWarp only redraws about every half second: a `forever` loop, a waiting block such as `wait` or `say … for … secs`, and a loop whose condition nothing inside it changes. Add `nowarp` after the function's inputs to fix any of them.

Point at a line to see the whole script or function it belongs to, drawn in your block theme, with that line's blocks outlined and a short note on what they do. Select some lines first and point inside the selection to see just their blocks. Ctrl/⌘ + Shift + O opens an outline of the scripts, functions and definitions; click one to jump to it. Shift + Alt + F tidies the indentation and blank lines.

The green flag applies the selected target’s draft before running. If there is an error, fix it and press the flag again. Apply other sprites’ drafts separately. Use Ctrl/⌘ + Enter to apply without starting the project, or Ctrl/⌘ + Shift + B to apply and run the green flag.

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

`x = 0` and `x += 5` are short for `set x to 0` and `change x by 5` (the same for `y`), unless a variable is called `x`. Scratch's own wording works for variables too: `set score to 0` and `change score by 1`.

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

Sprite variables belong to that sprite. Declare `var score = 0` on the Stage to share it. Sprites can then read and change score without declaring it again. Names use letters from any alphabet, digits and `_`. For a Scratch name with spaces or symbols, give the code a plain name and put the Scratch name after `named`, as in `var high_score named "high score" = 0`. Scripts then use `high_score`, and Scratch still shows high score. Use double quotes for literal text.

## Scope and starting values

A Stage variable is shared. A sprite variable belongs to the sprite and each clone gets its own copy. When moving scripts to another sprite, recreate the sprite-only declarations there. For shared data, apply the Stage declaration first. Check every reader before renaming or removing shared data.

A declaration describes stored data. If a render ends with `i` equal to 100, saving and reopening can show `var i = 100`. Put `i = 0` at the start of the calculation to reset it on every call. Reset a high score only when you mean to erase it.

Use a parameter for an input. Use a sprite variable for working data shared across scripts. Use `let` inside a function for a temporary name. It compiles to sprite storage, so a name like `var draw_row named "draw.row" = 0` can appear after conversion. Two simultaneous calls on the same sprite can overwrite that storage. Recursive calls need their own inputs or an explicit list used as a stack.

A parameter named `x` hides a variable named `x`. In an expression, `var x` reads the hidden variable. If a variable is named `timer`, use `timer()` for the sensing reporter. Names converted from blocks that contain spaces, punctuation or keywords get a plain code name with `named "..."` on their declaration. Double quotes produce a string instead.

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

## Lists of structs and grids

A struct groups values that belong together. A list of structs keeps one Scratch list per field (here `enemies.x`, `enemies.y` and `enemies.hp`), so it runs as fast as lists made by hand, and the item numbers always line up.

```text
struct Enemy { x, y, hp = 3 }
list<Enemy> enemies

on flag {
    delete all of enemies
    add Enemy(-100, 50) to enemies
    add Enemy(100, 50, 5) to enemies
    enemies[2].hp -= 1
    for e in enemies {
        say "Enemy at {e.x} has {e.hp} hp" for 1 secs
    }
    say length(enemies)
}
```

`Enemy(-100, 50)` leaves out `hp`, so it gets its default, 3. `add`, `insert … at`, `delete`, `delete all of` and `enemies[i] = Enemy(…)` work on every field at once. `enemies.hp` is the whole hp list, as in `index_of(4, enemies.hp)`.

A grid is a list with rows and columns, like a tile map. `list map[20][15]` holds 300 items, all 0; write `= 1` after it for another starting value. `map[x][y]` is one cell.

```text
const W = 4
list board[W][3]

on flag {
    board[2][3] = 1
    board[2][3] += 5
    say board[2][3]
}
```

## Names for values

`const GRAVITY = -1` names a value; assigning to it is an error. `enum State { IDLE, RUN, JUMP }` names numbers: IDLE is 0, RUN 1 and JUMP 2. Write `JUMP = 10` to start counting from 10. Both pair well with `switch`, and those on the Stage work in every sprite.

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

## Shortcuts

These shortcuts save typing. They turn into ordinary blocks, and plain blocks keep working just as well, so use whichever reads better.

```text
var score = 10
var lives = 3
list enemies = ["bat", "slime"]

on flag {
    score *= 2
    lives--
    say "Score: {score}, lives: {lives}" for 2 secs
    for i = 1 to 3 {
        say i for 0.5 secs
    }
    for enemy in enemies {
        say "Watch out for the {enemy}!" for 1 secs
    }
}
```

- `"Score: {score}"` puts values inside text, using join blocks. Write `\{` for a plain `{`.
- `*=`, `/=` and `%=` work like `+=`. `lives++` adds 1 and `lives--` subtracts 1.
- `for i = 1 to 10 { }` counts up by 1 from 1 to 10. To count down or in other steps, use a C-style loop: `for (var i = 10; i >= 0; i -= 5) { }`.
- `for enemy in enemies { }` runs once for each item of a list, with `enemy` set to that item.
- `min(a, b)`, `max(a, b)` and `clamp(x, low, high)` are built from comparisons. They read their values twice, so put a value that changes on each read, like `random(1, 6)`, in a variable first. `clamp` makes a large block, so in a loop that runs often, a plain `if` can be easier to read in Scratch.

`c ? a : b` gives `a` when `c` is true and `b` otherwise, as in `say lives > 1 ? "lives" : "life"`. Scratch has no block for it, so BlockScript works it out with an if/else just before the line, keeping it in a hidden variable. That's why it can't go in a condition checked on every turn of a loop, like `wait until` or `repeat until`. Put the value in a variable inside the loop there.

`do { } while condition` runs its lines once, then again while the condition is true.

`match` picks the first case that equals a variable or input. A case can list several values. `else` covers the rest. A ported project's `if … else if` chain that compares one variable to plain values, three cases or more, opens as a `match`. It still builds exactly the same blocks.

```text
var weather = "rain"

on flag {
    match weather {
        "sun" { say "Sunglasses!" }
        "rain", "snow" { say "Take a coat." }
        else { say "Just go." }
    }
}
```

`switch` works like in C. Each case runs until `break`. A case without `break` falls through into the next one. `default` runs when no case matches. `break` must be the last line of a case, because Scratch can't leave a block early.

```text
var day = 6

on flag {
    switch day {
        case 6, 7:
            say "Weekend!" for 1 secs
            break
        case 5:
            say "Almost..." for 1 secs
        default:
            say "School day" for 1 secs
    }
}
```

On Friday (5) this says both "Almost..." and "School day". When no case falls through, `switch` becomes plain if/else blocks, like `match`.

## Comments

A line starting with `//` is a comment (`#` works too). `/* … */` holds a comment of any length. A comment above a statement, or at the end of its line, becomes a Scratch comment on that block. A comment on its own, with blank lines around it, becomes a comment on the workspace. Block comments come back as `//` lines when blocks are converted to text.

## Macros

A macro gives a name to a value or a few statements. BlockScript puts the macro's body wherever it is used, before turning the text into blocks.

```text
var x = 3
var y = 9

macro SPEED = 5
macro sq(v) = v * v
macro swap(a, b) {
    let t = a
    a = b
    b = t
}

on flag {
    move SPEED * 2 steps
    say sq(x + 1) for 1 secs
    swap(x, y)
    say "{x} {y}" for 1 secs
}
```

`sq(x + 1)` gives 16. The input is calculated as a whole, never as `x + 1 * x + 1`. Macros on the Stage work in every sprite. A function's own input with the same name as a macro hides the macro inside that function.

## Saving your text with the project

Scratch keeps blocks, not text. When you apply text, BlockScript also keeps the text in the project, so macros, comments, shortcuts and your layout come back the next time you open it. This works only when BlockScript is saved with the project (Settings → BlockScript → Installation → Save with this project). Without that, or after the blocks are changed in the block editor, the text is rebuilt from the blocks. Macros then appear as the blocks they turned into, and shortcuts as their plain blocks.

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

Reporters give you a value to put inside another block. Some are single words like `answer`, `timer`, `mouse_x` and `x_pos`. Others take inputs in parentheses.

```text
on flag {
    ask "What is your name?" and wait
    say join("Hello, ", answer) for 2 secs
    repeat until touching(edge) {
        move random(1, 10) steps
    }
    say round(x_pos)
}
```

Use `+ - * / %` for arithmetic. The remainder operator `%` makes `7 % 3` equal 1. Try `abs(-5)`, `sqrt(81)`, `letter(1, "cat")`, `length("cat")`, `distance_to(mouse)` or `touching("Sprite2")`.

Scratch can point at a sprite or the mouse, but not at a spot on the stage. BlockScript adds these for points:

- `look at 100, 50` turns the sprite to face the point (100, 50). It's one `point in direction` block with the direction worked out inside it.
- `distance_to(100, 50)` is how far away that point is. With one value, `distance_to(mouse)` is still Scratch's own block.
- `atan2(y, x)` is the angle of the point (x, y) in degrees, from -180 to 180, measured from the right and turning anticlockwise, as in most languages. Scratch directions start at the top and turn clockwise; `look at` handles that for you.

Like `min`, these read their values twice, so put something like `random(1, 6)` in a variable first.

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

Here `double(3)` gives 6 and `positive(3)` gives true. Use `: value` for a round reporter and `: bool` for a pointed condition. Parameters are read-only. An input used as a condition, like `spin` in `if spin { }`, becomes a true/false input on its own. Write `spin: bool` only for one that is never used as a condition, for example one that is just passed along.

Scratch shows a custom block's inputs among its words, like `createBall x: () y: ()`. To keep that look in Scratch, give the block text after `named`, with each input in brackets. Its definition and calls still look like ordinary functions.

```text
func createBall(x, y, radius) named "createBall x: (x) y: (y) radius: (radius)" {
    go to x: x y: y
    set size to radius * 10
}

on flag {
    createBall(0, 0, 15)
}
```

An input can have a default value, used when a call leaves it out: with `func jump(height = 10, spin = false)`, `jump()` jumps 10 and `jump(20)` jumps 20. Inputs after one with a default need one too.

Block text with symbols works the same way: `func power_mod(a, b, n) named "a^b mod n (a) (b) (n)"`, called as `power_mod(2, 10, 7)`.

A function on the Stage can be called from every sprite. Scratch can't call blocks in another sprite, so each sprite that calls one gets its own copy. Applying the Stage text again updates the copies in the sprites whose text was saved with the project. A sprite's own function with the same name is used in place of the Stage's.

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

To draw the result, load Pen and test one row. Convert stage pixels to inputs with expressions like `x_pos * zoom - centerX` after declaring your scale and offset. Lift the pen before moving back to the left edge. A 480 by 360 image can take over 17 million iterations. Keep the point calculation fast, use a `nowarp` outer loop and yield between rows. Leave Auto green flag off while tuning it.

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

Load Pen in TurboWarp first. Its blocks are written with their internal name and inputs in the order they appear on the block. `use pen` at the top lets you leave out the `pen.` before each one:

```text
use pen

on flag {
    clear()
    penDown()
    repeat 4 {
        move 60 steps
        turn right 90
    }
    penUp()
}
```

Without `use pen`, write `pen.clear()`. When blocks become text, every extension gets its `use` line automatically, unless one of its block names could be confused with something else (one of your functions, a BlockScript word, or another extension's block); then its blocks keep their prefix.

An extension with a long or hard name can get a short one: after `use SPdisText as text`, write `text.removeAllTxt()`. Each sprite has its own `use` lines. Your functions and BlockScript's own reporters keep their names: if a function is called `clear`, `clear()` calls it, and `pen.clear()` still means the Pen block.

To look up an unfamiliar block, build a small script in Code and open Text to see its spelling. The editor reads loaded extension definitions automatically. Some custom blocks may be unsupported.

## Missing extensions and menus

If a project cannot open as text, keep the original blocks. Identify the affected sprite and the extension named in the error. Check that the original extension is present and trusted before loading it. An unknown extension URL can run someone else’s code.

The editor reads definitions from the running TurboWarp project. An offline converter may lack the same definitions. Try a single block in a copy of the project. Keep the generated extension ID, capitalization and input order. If that block still fails, keep the affected target in Code and report the block name and a minimal example.

Dropdowns can look like ordinary strings. For example, `go to mouse` selects the pointer, while `go to "mouse"` refers to a sprite named mouse. Check exact costume, backdrop, message and sound names after moving a stack.

A custom block defined with My Blocks belongs to one target. Copy its definition with its callers. Keep the generated parameter order, boolean inputs and return shape. An extension call such as `pen.clear()` instead needs the matching extension loaded.

## Calls to missing custom blocks

A script copied from another sprite can call a custom block that this sprite doesn't define. Scratch keeps such a call: it does nothing, and as a value it is empty. The text declares it on one line, so the calls stay as they are:

```text
missing func getGidx(input1, input2)

on flag {
    say getGidx(1, 2)
}
```

## Reading generated text and fixing errors

- Script positions stay hidden in Text. Arrange scripts in Code before editing.
- `loose { move 10 steps }` is a stack without an event. Click the stack in Code to run it.
- `//` starts a comment. Apply keeps your original source in this session, including comments and blank lines. Editing blocks directly can rebuild the text. A saved .sb3 stores Scratch blocks and current values, so keep a separate text copy for exact formatting across sessions.
- If Apply reports a line, check for a missing closing brace, quote or word. Write `move 10 steps` in full.
- If a name is unknown, check spelling, declaration and scope. Quote messages like `say "hello"` and leave variables unquoted like `say clicks`.
- If the underlying blocks changed, copy your draft before pressing Alt + R. Reload discards the draft. Only applied blocks are saved with the project.

## Verify the finished port

- Start twice. Check resets, saved data, initial costumes, visibility and pen marks.
- Try each input, including holding a key, clicking a clone and switching backdrops. Compare the order of events with your original.
- Check first and last list items, empty lists, zero values and boundary comparisons. Test custom reporters separately before putting them back inside a large loop.
- Inspect Code for detached stacks and missing inputs. Compare the Stage and each changed sprite. Undo in Text changes the draft. Apply it again to update the blocks.
- Save, close and reopen the copy. Confirm that extensions load, assets play and the same input still produces the expected result. Keep the original until that check passes.
