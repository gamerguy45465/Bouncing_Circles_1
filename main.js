const vertexShaderText = `
    precision mediump float;
    
    attribute vec2 vertPosition;
    
    void main()
    {
        gl_Position = vec4(vertPosition, 0.0, 1.0);
    }
    
    
`;


const fragmentShaderText = `
    precision mediump float;
    uniform vec4 uColor;
    void main()
    {
        gl_FragColor = uColor;
    }
`;



let colorArray = [];




main();


async function main()
{

    const canvas = document.getElementById('glcanvas');
    const gl = canvas.getContext('webgl');


    if(!gl) {
        alert('WebGL not supported')
    }


    gl.clearColor(0.75, 0.85, 0.8, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    //Create shaders
    let shaderProgram = initShaderProgram(gl, vertexShaderText, fragmentShaderText);


    // Create buffer
    const sides = 32;
    const quantity = 50;
    //const circleVertexBufferObject = gl.createBuffer();
    //gl.bindBuffer(gl.ARRAY_BUFFER, circleVertexBufferObject);
    const CircleArray = createCircles(gl, shaderProgram, sides, quantity);


    console.log(CircleArray);


    await sleep(2000);

    const vectorArray = [];
    for(let i = 0; i < quantity * 2; i++) {
        const min = -0.1;
        const max = 0.1;
        vectorArray.push(Math.random() * (max - min) + min);
    }
    while(true)
    {
        let color_i = 0;
        gl.clearColor(0.75, 0.85, 0.8, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);


        let i = 0;
        CircleArray.forEach(circleVertices => {
            if(circleVertices[0] >= 1 || circleVertices[0] <= -1 || circleVertices[1] >= 1 || circleVertices[1] <= -1)
            {
                //const min = -0.4;
                //const max = 0.4;
                //vectorArray[i] = Math.random() * (max - min) + min;
                vectorArray[i] = -vectorArray[i];
                vectorArray[i + 1] = -vectorArray[i + 1];

                colorArray[color_i] = Math.random();
                colorArray[color_i + 1] = Math.random();
                colorArray[color_i + 2] = Math.random();
            }
            for(let j = 0; j < circleVertices.length; j += 2)
            {
                circleVertices[j] += vectorArray[i];
                circleVertices[j + 1] += vectorArray[i + 1];
            }
            i += 2;
            const circleVertexBufferObject = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, circleVertexBufferObject);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(circleVertices), gl.STATIC_DRAW);


            // Set Vertex Attributes

            const positionAttribLocation = gl.getAttribLocation(shaderProgram, 'vertPosition');
            gl.vertexAttribPointer(positionAttribLocation, 2, gl.FLOAT, false, 2 * Float32Array.BYTES_PER_ELEMENT, 0);

            gl.enableVertexAttribArray(positionAttribLocation);


            // Set Uniforms
            const colorUniformLocation = gl.getUniformLocation(shaderProgram, "uColor");


            const theColor = [colorArray[color_i], colorArray[color_i + 1], colorArray[color_i + 2], 1];


            gl.uniform4fv(
                colorUniformLocation,
                theColor
            );


            // Main render loop


            // Starts the Shader Program, which draws one frame to the screen.
            gl.drawArrays(gl.TRIANGLE_FAN, 0, sides + 2);
            color_i += 3;


        });

        await sleep(10);

    }

    /*function CreateCircleVertices(sides)
    {
        const positions = []; // 800 600
        let origin_position = (Math.random());
        positions.push(origin_position);
        positions.push(origin_position);
        for(let i = 0; i <= sides; i++)
        {
            const radians = i / sides * 2 * Math.PI;
            const x = Math.cos(radians) * 0.15 + origin_position;
            const y = Math.sin(radians) * 0.2 + origin_position;
            positions.push(x);
            positions.push(y);
        }
        return positions;
    }

    const sides = 5000;
    const circleVertices = CreateCircleVertices(sides);

    /*const test = document.getElementById("myList");

    circleVertices.forEach(item => {
       const li = document.createElement("li");
       li.textContent = item;
       test.appendChild(li);
    });


    const circleVertexBufferObject = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, circleVertexBufferObject);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(circleVertices), gl.STATIC_DRAW);


    // Set Vertex Attributes

    const positionAttribLocation = gl.getAttribLocation(shaderProgram, 'vertPosition');
    gl.vertexAttribPointer(positionAttribLocation, 2, gl.FLOAT, false, 2 * Float32Array.BYTES_PER_ELEMENT, 0);

    gl.enableVertexAttribArray(positionAttribLocation);


    // Set Uniforms
    const colorUniformLocation = gl.getUniformLocation(shaderProgram, 'uColor');


    const theColor = [0, 0, 1, 1];


    gl.uniform4fv(
        colorUniformLocation,
        theColor
    );


    // Main render loop


    // Starts the Shader Program, which draws one frame to the screen.
    gl.drawArrays(gl.TRIANGLE_FAN, 0, sides + 2); */


}

function createCircles(gl, shaderProgram, sides, quantity)
{
    const circleArray = [];
    for(let i = 0; i < quantity; i++)
    {
        function CreateCircleVertices(sides)
        {
            const positions = []; // 800 600
            const max = 1;
            const min = -1;
            let origin_position_x = (Math.random() * (max - min) + min);
            let origin_position_y = (Math.random() * (max - min) + min);

            const minRadius = 0.05;
            const maxRadius = 0.10;

            const radius = minRadius + Math.random() * (maxRadius - minRadius);
            positions.push(origin_position_x);
            positions.push(origin_position_y);
            for(let i = 0; i <= sides; i++)
            {
                const radians = i / sides * 2 * Math.PI;
                //console.log(scale_x, scale_y);
                const scale = Math.random()
                const x = Math.cos(radians) * radius + origin_position_x;
                const y = Math.sin(radians) * radius + origin_position_y;
                //const x = Math.cos(radians) * scale_x + origin_position_x;
                //const y = Math.sin(radians) * scale_y + origin_position_y;
                positions.push(x);
                positions.push(y);
            }
            return positions;
        }

        //const sides = 5000;
        const circleVertices = CreateCircleVertices(sides);


        circleArray.push(circleVertices);

        /*const test = document.getElementById("myList");

        circleVertices.forEach(item => {
           const li = document.createElement("li");
           li.textContent = item;
           test.appendChild(li);
        }); */

        const circleVertexBufferObject = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, circleVertexBufferObject);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(circleVertices), gl.STATIC_DRAW);


        // Set Vertex Attributes

        const positionAttribLocation = gl.getAttribLocation(shaderProgram, 'vertPosition');
        gl.vertexAttribPointer(positionAttribLocation, 2, gl.FLOAT, false, 2 * Float32Array.BYTES_PER_ELEMENT, 0);

        gl.enableVertexAttribArray(positionAttribLocation);


        // Set Uniforms
        const colorUniformLocation = gl.getUniformLocation(shaderProgram, "uColor");

        const r = Math.random();
        const g = Math.random();
        const b = Math.random();
        const theColor = [r, g, b, 1];
        //const theColor = [Math.random() * 255, Math.random() * 255, Math.random() * 255, 2];

        colorArray.push(r, g, b);

        gl.uniform4fv(
            colorUniformLocation,
            theColor
        );


        // Main render loop


        // Starts the Shader Program, which draws one frame to the screen.
        gl.drawArrays(gl.TRIANGLE_FAN, 0, sides + 2);
    }

    return circleArray;

}

function initShaderProgram(gl, vsSource, fsSource)
{
    // Create and compile the two shaders.
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);


    // Combine the two shaders into a shader program
    const shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);


    // If creating the shader program failed, alert
    if(!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS))
    {
        alert( 'Unable to initialize the shader program: ' + gl.getProgramInfoLog(shaderProgram));
        return null;
    }

    gl.validateProgram(shaderProgram); // asks the GPU/driver to check whether a linked shader program is valid for execution in the current WebGL state

    // If there is an error validating the shader program, alert
    if(!gl.getProgramParameter(shaderProgram, gl.VALIDATE_STATUS))
    {
        console.error('ERROR validating program!', gl.getProgramInfoLog(shaderProgram));
        return;
    }

    gl.useProgram(shaderProgram);

    return shaderProgram;

}


function loadShader(gl, type, source) {
    // Make an empty shader
    const shader = gl.createShader(type);


    // Send the source to the shader object
    gl.shaderSource(shader, source); // Part of the WebGL API that is used to set the source code of a WebGLShader object
    // This method takes a WebGLShader object and a string containing the GLSL source code as arguments.


    // Compile the shader program
    gl.compileShader(shader);



    // If compiling the shader failed, alert
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        alert('Error compiling shader: ' + gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }

    return shader;
}


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}