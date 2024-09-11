
        {/* <GaugeComponent
  id="unique-gauge-id"
  className="custom-gauge"
  style={{ width: '100%' }} // Adjust width as needed
  radial // This will set the gauge to radial mode
  value={674} // Set the value to 276
  minValue={0} // Set the minimum value
  maxValue={1000} // Set the maximum value to something higher than 276
  arc={{
    subArcs: [
      {
        limit: 100,
        color: '#EA4228',
        showTick: false
      },
      {
        limit: 250,
        color: '#F58B19',
        showTick: false
      },
     
      {
        limit: 450,
        color: '#F5CD19' ,
        showTick: false
      },
      {
        limit: 650,
        color: '#EA4228',
        showTick: false
      },
      {
        limit: 850,
        color:  '#F9FC16' ,
        showTick: false
      },
      {
        limit: 950,
        color:  '#5BE12C' ,
        showTick: false
      },
    ],
    cornerRadius: 7, // Customize corner radius if needed
    emptyColor: '#E8E9F1', // Blue color for the unfilled portion
  }}

 
  labels={{
    valueLabel: {
      formatTextValue: (value) => `${value}`, // Display the value without percentage
      style: { fontSize: "35px", fill: "#59606E", }, // Customize label style
      hide: false // Ensure the value label is visible
    },
    tickLabels: {
      hideMinMax: true // Hide the minimum and maximum labels
    }
  }}
/> */}

          {/* <GaugeChart
            id="gauge-chart"
            nrOfLevels={40} 
            colors={["#FF5F6D", "#FFC371", "#00C9FF", "#92FE9D"]} 
            arcWidth={0.2}
            percent={score / 1000} 
            needleColor="#345243"
            needleBaseColor="#000000"
            hideText={false}
            arcPadding={0.05}
            cornerRadius={1} 
            textColor="#000000"
            formatTextValue={() => `${score}`} // Format the text in the center
          /> */}