// vec4 grayscale_img = texture2D(u_tex0, st);

// float grayscale_value = dot(grayscale_img.rgb, vec3(0.299, 0.587, 0.114)); 

// float waveHeight = 0.02; 
// float waveFrequency = 4.0; 
// float speed = 1.5; 
// float transitionSpeed = 1.0; 
// float transition = (st.x * 6.0) - (u_time * transitionSpeed); 

// float yDistortion = waveHeight * wavePattern(st.x, waveFrequency, speed, u_time); 
// vec2 grayscale_uv = vec2(st.x, st.y + yDistortion * smoothstep(0.0, 1.0, transition)); 
// vec4 grayscale_wave_img = texture2D(u_tex0, grayscale_uv); 

// float grayscale_wave_value = dot(grayscale_wave_img.rgb, vec3(0.299, 0.587, 0.114)); 

// vec4 color_img = texture2D(u_tex0, st); 
// vec3 final_color = mix(color_img.rgb,vec3(grayscale_wave_value), smoothstep(0.0, 1.0, transition)); 


// gl_FragColor = vec4(final_color, 1.0);