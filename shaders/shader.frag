#version 330 core

out vec4 FragColor;

uniform vec3 iResolution; // 屏幕分辨率
uniform float iTime;      // 时间（秒）

void main() {
    // 转换坐标到[-1.0, 1.0]
    vec2 uv = gl_FragCoord.xy / iResolution.xy;
    uv -= 1.0

    vec3 color = vec3(step-0.5, uv.x);

    // 你的 ShaderToy 代码放这里
    // FragColor = vec4(uv, sin(iTime) * 0.5 + 0.5, 1.0);
    FragColor = vec4(color, 1.0);
}
