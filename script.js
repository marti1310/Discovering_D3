const url = "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json";

const w = 900;
const h = 500;
const padding = 60;

const svg = d3
    .select("#chart")
    .attr("width", w)
    .attr("height", h);

const tooltip = d3.select("#tooltip");

d3.json(url).then(data => {
    const dataset = data.data;

    const dates = dataset.map(d => new Date(d[0]));
    const gdp = dataset.map(d => d[1]);

    const xScale = d3.scaleTime()
        .domain([d3.min(dates), d3.max(dates)])
        .range([padding, w - padding]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(gdp)])
        .range([h - padding, padding]);

    svg.append("g")
        .attr("id", "x-axis")
        .attr("transform", `translate(0, ${h - padding})`)
        .call(d3.axisBottom(xScale));

    svg.append("g")
        .attr("id", "y-axis")
        .attr("transform", `translate(${padding}, 0)`)
        .call(d3.axisLeft(yScale));


    const barWidth = (w - 2 * padding) / dataset.length;

    svg.selectAll(".bar")
        .data(dataset)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => xScale(new Date(d[0])))
        .attr("y", d => yScale(d[1]))
        .attr("width", barWidth)
        .attr("height", d => h - padding - yScale(d[1]))
        .attr("data-date", d => d[0])
        .attr("data-gdp", d => d[1])
        .on("mouseover", function (e, d) {
            tooltip
                .style("opacity", 1)
                .attr("data-date", d[0])
                .html(`${d[0]}<br>${d[1]} Billion USD`)
                .style("left", e.pageX + 10 + "px")
                .style("top", e.pageY - 40 + "px");
        })
        .on("mouseout", () => tooltip.style("opacity", 0));
});
