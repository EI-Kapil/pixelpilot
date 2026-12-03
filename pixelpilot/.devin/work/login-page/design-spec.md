# Design spec — Login (node 4:78)

## Design tokens

### Colors
- Primary blue: `#5b86e5`
- Left panel overlay: `rgba(91,134,229,0.51)` (primary blue at 51% over white)
- Logo letter color: `#abc1f2`
- Label grey: `#9d9d9d`
- Card border: `#dbdbdb`
- Text black: `#000000`
- White: `#ffffff`
- Page background (behind card): `#5b86e5`

### Typography (font family: Telegraf; weights Regular and UltraBold)
Fallback stack suggestion if Telegraf is unavailable: a heavy grotesque
(e.g. `font-sans` with `font-extrabold` for UltraBold, `font-normal` for Regular).

| Element | Weight | Size | Line-height | Letter-spacing | Color |
|---|---|---|---|---|---|
| Hero text | Regular / UltraBold mix | 50px | 60px | 2px | white / `#5b86e5` accent |
| "Sign-in" heading | UltraBold | 30px | 40px | 2.4px | black |
| Field labels (Email, Password) | Regular | 16px | 40px | 1.28px | `#9d9d9d` |
| Login button text | UltraBold | 16px | 40px | 1.28px | white |
| "Don't have an account?" | Regular | 16px | 40px | 1.28px | black |
| "Signup Here" | UltraBold | 16px | 40px | 1.28px | `#5b86e5` |
| Footer "figma.com/@designspacee" | Regular | 16px | 40px | 1.28px | white |
| Logo letter "S" | UltraBold | 300px | 40px | 24px | `#abc1f2` |

### Radius / shadows
- White right panel: `border-radius: 50px`
- Login button: `border-radius: 8px`
- Logo shape: `border-top-right-radius: 120px; border-bottom-right-radius: 120px`
- Outer card: 1px solid `#dbdbdb`
- Logo shape has a soft drop shadow (visible in screenshot)

## Layout structure

Canvas: the frame is a full-page design sized for a 2228×~1326 canvas.
- Root `Login` (4:78): blue `#5b86e5` background, fills viewport.
- Card `Login` (4:35): white, 1920×1080, positioned at left 154 / top 123
  (i.e. centered in the canvas with blue margin around it), 1px `#dbdbdb`
  border, `overflow: hidden`.
- Inside the card (`login-page`, 4:80):
  - Left overlay (4:36): 1920×1080 `rgba(91,134,229,0.51)` covering the
    whole card, but visually only the left ~648px shows blue because...
  - Right white panel (4:37): 1325×1080 white, `border-radius: 50px`,
    at left 648 — covers the right portion with a rounded left edge.
  - So the card splits: left ~648px light-blue panel, right white panel
    with a 50px rounded top-left/bottom-left edge.

### Left panel contents (positions relative to card)
- Hero text (4:40) at left 80, top 203, width 473, three lines:
  - "Need webdesign " (Regular, white, 50px)
  - "for your business? " (Regular, white, 50px)
  - "Design Spacee" in UltraBold `#5b86e5` + " will help you.  " in Regular white
- Logo group (4:60) at left 165, top 589:
  - Shape (4:61): 303×303 `#5b86e5` square, only right side rounded
    (`rounded-tr/br-[120px]`), forming a "D"-like rounded shape.
  - Letter "S" (4:62): 300px UltraBold `#abc1f2`, centered over the shape.
- Footer (4:59) at left 201, top 1014: "figma.com/@designspacee" white 16px.

### Right panel contents (positions relative to card)
- "Sign-in" (4:41) at left 1023, top 321.
- `login-content` group (4:63):
  - Email label (4:52) at left 1023, top 473; underline (4:53) at top 520,
    width 575, 1px line.
  - Password label (4:55) at left 1023, top 549; underline (4:56) at top 596,
    width 575.
  - Login button rect (4:57): 575×60 `#5b86e5`, radius 8, at left 1023, top 640.
  - "Login" text (4:58) centered on the button, at left 1286, top 650.
  - "Don't have an account? Signup Here" (4:38) at left 1179, top 719.

The form column therefore runs from x=1023 to x=1598 (575px wide), roughly
centered within the white panel (white panel spans 648–1973).

## Visible text (exact)
- "Need webdesign "
- "for your business? "
- "Design Spacee" + " will help you.  "
- "Sign-in"
- "Email"
- "Password"
- "Login"
- "Don’t have an account? " + "Signup Here" (note the curly apostrophe ’)
- "figma.com/@designspacee"
- "S" (logo letter)

## Assets
- `imgLine1` — 1px horizontal divider line SVG, used under Email and Password
  (width 575 each). URL (temporary, download with curl -L into src/assets/):
  https://www.figma.com/api/mcp/asset/c3b2d09e-d0be-44c9-9d48-4c6d8f3074ec.svg
  The same asset is used twice. (A simple border-bottom may substitute if the
  SVG is just a grey line — match its stroke color.)

## Screenshot description
A desktop login screen. A blue (#5b86e5) page background frames a large
rounded-corner card. Left third of the card is a translucent light-blue panel
containing, top-down: a large 3-line headline "Need webdesign / for your
business? / Design Spacee will help you." where "Design Spacee" is bold blue
and the rest is white; a big logo lower-left — a blue square with a fully
rounded right edge (like a "D") containing a huge light-blue "S"; and small
white footer text "figma.com/@designspacee" at the bottom. The right two-thirds
is a white panel with a 50px rounded left edge, holding a vertically-centered
form: "Sign-in" bold heading, grey "Email" and "Password" labels each with a
thin underline, a solid blue "Login" button, and below it "Don't have an
account? Signup Here" with "Signup Here" in bold blue.

## Reference code
```tsx
const imgLine1 = "https://www.figma.com/api/mcp/asset/c3b2d09e-d0be-44c9-9d48-4c6d8f3074ec.svg";

export default function Login() {
  return (
    <div className="bg-[#5b86e5] relative size-full" data-node-id="4:78" data-name="Login">
      <div className="absolute bg-white border border-[#dbdbdb] border-solid h-[1080px] left-[154px] overflow-clip top-[123px] w-[1920px]" data-node-id="4:35" data-name="Login">
        <div className="absolute contents left-[-1px] top-[-1px]" data-node-id="4:80" data-name="login-page">
          <div className="absolute bg-[rgba(91,134,229,0.51)] h-[1080px] left-0 top-0 w-[1920px]" data-node-id="4:36" />
          <div className="absolute bg-white h-[1080px] left-[648px] rounded-[50px] top-0 w-[1325px]" data-node-id="4:37" />
          <div className="[word-break:break-word] absolute font-['Telegraf:UltraBold'] h-[236px] leading-[0] left-[80px] not-italic text-[0px] text-white top-[203px] tracking-[2px] w-[473px] whitespace-pre-wrap" data-node-id="4:40">
            <p className="font-['Telegraf:Regular'] leading-[60px] mb-0 text-[50px]">{`Need webdesign `}</p>
            <p className="font-['Telegraf:Regular'] leading-[60px] mb-0 text-[50px]">{`for your business? `}</p>
            <p className="text-[50px]">
              <span className="font-['Telegraf:UltraBold'] leading-[60px] text-[#5b86e5]">Design Spacee</span>
              <span className="font-['Telegraf:Regular'] leading-[60px]">{` will help you.  `}</span>
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Telegraf:UltraBold'] leading-[40px] left-[1023px] not-italic text-[30px] text-black top-[321px] tracking-[2.4px] whitespace-nowrap" data-node-id="4:41">
            Sign-in
          </p>
          <div className="absolute contents left-[1023px] top-[473px]" data-node-id="4:63" data-name="login-content">
            <p className="[word-break:break-word] absolute font-['Telegraf:Regular'] leading-[0] left-[1179px] not-italic text-[16px] text-black top-[719px] tracking-[1.28px] whitespace-nowrap" data-node-id="4:38">
              <span className="leading-[40px]">{`Don’t have an account? `}</span>
              <span className="font-['Telegraf:UltraBold'] leading-[40px] text-[#5b86e5]">Signup Here</span>
            </p>
            <div className="absolute contents left-[1023px] top-[473px]" data-node-id="4:51" data-name="input-name">
              <p className="[word-break:break-word] absolute font-['Telegraf:Regular'] leading-[40px] left-[1023px] not-italic text-[#9d9d9d] text-[16px] top-[473px] tracking-[1.28px] whitespace-nowrap" data-node-id="4:52">
                Email
              </p>
              <div className="absolute h-0 left-[1023px] top-[520px] w-[575px]" data-node-id="4:53">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine1} />
                </div>
              </div>
            </div>
            <div className="absolute contents left-[1023px] top-[549px]" data-node-id="4:54" data-name="input-name">
              <p className="[word-break:break-word] absolute font-['Telegraf:Regular'] leading-[40px] left-[1023px] not-italic text-[#9d9d9d] text-[16px] top-[549px] tracking-[1.28px] whitespace-nowrap" data-node-id="4:55">
                Password
              </p>
              <div className="absolute h-0 left-[1023px] top-[596px] w-[575px]" data-node-id="4:56">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine1} />
                </div>
              </div>
            </div>
            <div className="absolute bg-[#5b86e5] h-[60px] left-[1023px] rounded-[8px] top-[640px] w-[575px]" data-node-id="4:57" />
            <p className="[word-break:break-word] absolute font-['Telegraf:UltraBold'] leading-[40px] left-[1286px] not-italic text-[16px] text-white top-[650px] tracking-[1.28px] whitespace-nowrap" data-node-id="4:58">
              Login
            </p>
          </div>
          <p className="[word-break:break-word] absolute font-['Telegraf:Regular'] leading-[40px] left-[201px] not-italic text-[16px] text-white top-[1014px] tracking-[1.28px] whitespace-nowrap" data-node-id="4:59">
            figma.com/@designspacee
          </p>
          <div className="absolute contents left-[165px] top-[589px]" data-node-id="4:60" data-name="logo">
            <div className="absolute bg-[#5b86e5] left-[165px] rounded-br-[120px] rounded-tr-[120px] size-[303px] top-[589px]" data-node-id="4:61" />
            <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Telegraf:UltraBold'] h-[287.233px] justify-center leading-[0] left-[307.09px] not-italic text-[#abc1f2] text-[300px] text-center top-[761.62px] tracking-[24px] w-[176.179px]" data-node-id="4:62">
              <p className="leading-[40px]">S</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```
